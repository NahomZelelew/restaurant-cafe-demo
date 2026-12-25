import { randomInt } from 'node:crypto';
import { z } from 'zod';
import { pool } from '../config/db.js';
import { AppError } from '../middleware/errorHandler.js';

const ORDER_STATUSES = ['PENDING', 'PREPARING', 'READY', 'COMPLETED', 'CANCELLED'];
const CODE_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const MAX_QUANTITY = 100;
const MAX_TOTAL_SANTIM = 9_999_999_999; 

const itemSchema = z.object({
  menuItemId: z.number().int().positive(),
  quantity: z.number().int().positive().max(MAX_QUANTITY),
});

const baseOrderShape = {
  customerName: z.string().trim().min(1).max(100),
  phone: z
    .string()
    .trim()
    .max(20)
    .regex(/^\+?[0-9\s-]{7,}$/, 'Invalid phone number'),
  items: z.array(itemSchema).min(1).max(50),
};

const createOrderSchema = z.discriminatedUnion('orderType', [
  z.object({
    ...baseOrderShape,
    orderType: z.literal('Delivery'),
    address: z.string().trim().min(1).max(255),
  }),
  z.object({
    ...baseOrderShape,
    orderType: z.literal('Pickup'),
  }),
  z.object({
    ...baseOrderShape,
    orderType: z.literal('Dine-in'),
    tableNumber: z.number().int().positive().max(10_000),
  }),
]);

const listOrdersSchema = z.object({
  status: z.enum(ORDER_STATUSES).optional(),
});

const orderIdSchema = z.object({
  id: z.coerce.number().int().positive(),
});

const updateStatusSchema = z.object({
  status: z.enum(ORDER_STATUSES),
});


function validate(schema, data) {
  const result = schema.safeParse(data ?? {});
  if (!result.success) {
    const message = result.error.issues
      .map((issue) => `${issue.path.join('.') || 'body'}: ${issue.message}`)
      .join('; ');
    throw new AppError(message, 400);
  }
  return result.data;
}

const toSantim = (value) => Math.round(Number(value) * 100);
const fromSantim = (santim) => (santim / 100).toFixed(2);

function generateOrderCode() {
  let suffix = '';
  for (let i = 0; i < 6; i += 1) {
    suffix += CODE_ALPHABET[randomInt(CODE_ALPHABET.length)];
  }
  return `ORD-${suffix}`;
}

function mergeItems(items) {
  const quantities = new Map();
  for (const { menuItemId, quantity } of items) {
    quantities.set(menuItemId, (quantities.get(menuItemId) ?? 0) + quantity);
  }

  return [...quantities].map(([menuItemId, quantity]) => {
    if (quantity > MAX_QUANTITY) {
      throw new AppError(`Quantity for menu item ${menuItemId} exceeds ${MAX_QUANTITY}`, 400);
    }
    return { menuItemId, quantity };
  });
}

async function insertOrder(conn, order) {
  for (let attempt = 1; attempt <= 5; attempt += 1) {
    const orderCode = generateOrderCode();
    try {
      const [result] = await conn.execute(
        `INSERT INTO orders
          (order_code, customer_name, phone, order_type, table_number, address, total_price, status)
          VALUES (?, ?, ?, ?, ?, ?, ?, 'PENDING')`,
        [
          orderCode,
          order.customerName,
          order.phone,
          order.orderType,
          order.tableNumber,
          order.address,
          order.totalPrice,
        ],
      );
      return { id: result.insertId, orderCode };
    } catch (error) {
      if (error.code !== 'ER_DUP_ENTRY') throw error;
    }
  }
  throw new AppError('Could not generate an order code, please try again', 503);
}

export async function createOrder(req, res) {
  const body = validate(createOrderSchema, req.body);
  const items = mergeItems(body.items);
  const tableNumber = body.orderType === 'Dine-in' ? body.tableNumber : null;
  const address = body.orderType === 'Delivery' ? body.address : null;

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    const ids = items.map((item) => item.menuItemId).sort((a, b) => a - b);
    const [menuRows] = await conn.query(
      `SELECT id, name, price, is_available
        FROM menu_items
        WHERE id IN (?)
        ORDER BY id
          FOR UPDATE`,
      [ids],
    );
    const menuById = new Map(menuRows.map((row) => [row.id, row]));

    let totalSantim = 0;
    const lines = items.map(({ menuItemId, quantity }) => {
      const menuItem = menuById.get(menuItemId);
      if (!menuItem) {
        throw new AppError(`Menu item ${menuItemId} does not exist`, 400);
      }
      if (Number(menuItem.is_available) !== 1) {
        throw new AppError(`${menuItem.name} is sold out`, 400);
      }

      const unitSantim = toSantim(menuItem.price);
      const lineSantim = unitSantim * quantity;
      totalSantim += lineSantim;

      return {
        menuItemId,
        name: menuItem.name,
        quantity,
        unitPrice: fromSantim(unitSantim),
        lineTotal: fromSantim(lineSantim),
      };
    });

    if (totalSantim > MAX_TOTAL_SANTIM) {
      throw new AppError('Order total is too large', 400);
    }
    const totalPrice = fromSantim(totalSantim);

    const { id, orderCode } = await insertOrder(conn, {
      customerName: body.customerName,
      phone: body.phone,
      orderType: body.orderType,
      tableNumber,
      address,
      totalPrice,
    });

    await conn.query(
      `INSERT INTO order_items
        (order_id, menu_item_id, item_name_snapshot, quantity, unit_price)
        VALUES ?`,
      [lines.map((l) => [id, l.menuItemId, l.name, l.quantity, l.unitPrice])],
    );

    await conn.commit();

    res.status(201).json({
      success: true,
      data: {
        id,
        orderCode,
        orderType: body.orderType,
        tableNumber,
        address,
        status: 'PENDING',
        totalPrice,
        items: lines,
      },
    });
  } catch (error) {
    await conn.rollback().catch((e) => console.error('Rollback failed:', e));
    throw error;
  } finally {
    conn.release();
  }
}

export async function getOrders(req, res) {
  const { status } = validate(listOrdersSchema, req.query);

  const [orders] = await pool.execute(
    `SELECT id, order_code, customer_name, phone, order_type, table_number, address, total_price, status, payment_status, payment_method, created_at
    FROM orders
    ${status ? 'WHERE status = ?' : ''}
    ORDER BY created_at DESC, id DESC`,
    status ? [status] : [],
  );

  const itemsByOrder = new Map(orders.map((order) => [order.id, []]));

  if (orders.length > 0) {
    const [items] = await pool.query(
      `SELECT id, order_id, menu_item_id, item_name_snapshot, quantity, unit_price
        FROM order_items
        WHERE order_id IN (?)
        ORDER BY id`,
      [[...itemsByOrder.keys()]],
    );

    for (const item of items) {
      itemsByOrder.get(item.order_id).push({
        id: item.id,
        menuItemId: item.menu_item_id,
        name: item.item_name_snapshot,
        quantity: item.quantity,
        unitPrice: item.unit_price,
      });
    }
  }

  res.json({
    success: true,
    data: orders.map((o) => ({
      id: o.id,
      orderCode: o.order_code,
      customerName: o.customer_name,
      phone: o.phone,
      orderType: o.order_type,
      tableNumber: o.table_number,
      address: o.address,
      totalPrice: o.total_price,
      status: o.status,
      paymentStatus: o.payment_status,
      paymentMethod: o.payment_method,
      createdAt: o.created_at,
      items: itemsByOrder.get(o.id),
    })),
  });
}

export async function updateOrderStatus(req, res) {
  const { id } = validate(orderIdSchema, req.params);
  const { status } = validate(updateStatusSchema, req.body);
  const [result] = await pool.execute('UPDATE orders SET status = ? WHERE id = ?', [status, id]);

  if (result.affectedRows === 0) {
    throw new AppError('Order not found', 404);
  }

  res.json({ success: true, data: { id, status } });
}
