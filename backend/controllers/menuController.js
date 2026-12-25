import { z } from 'zod';
import { pool } from '../config/db.js';
import { AppError } from '../middleware/errorHandler.js';

const menuQuerySchema = z.object({
  category: z.string().trim().min(1).max(80).optional(),
  available: z.enum(['true', 'false']).optional(),
});

const menuFields = {
  name: z.string().trim().min(1).max(150),
  category: z.string().trim().min(1).max(80),
  price: z.number().positive().max(99999999.99).multipleOf(0.01),
  description: z.string().trim().max(1000).nullable(),
  imageUrl: z.url({ protocol: /^https?$/ }).max(500).nullable(),
  isAvailable: z.boolean(),
};

const createSchema = z.strictObject({
  ...menuFields,
  description: menuFields.description.default(null),
  imageUrl: menuFields.imageUrl.default(null),
  isAvailable: menuFields.isAvailable.default(true),
});

const updateSchema = z
  .strictObject(menuFields)
  .partial()
  .refine((data) => Object.keys(data).length > 0, 'Provide at least one field to update');

const idSchema = z.coerce.number().int().positive();

const COLUMNS = {
  name: 'name',
  category: 'category',
  price: 'price',
  description: 'description',
  imageUrl: 'image_url',
  isAvailable: 'is_available',
};

const toMenuItem = (row) => ({
  id: row.id,
  name: row.name,
  category: row.category,
  price: Number(row.price),
  description: row.description,
  imageUrl: row.image_url,
  isAvailable: Boolean(row.is_available),
});

function validate(schema, value) {
  const result = schema.safeParse(value);
  if (!result.success) throw new AppError(z.prettifyError(result.error), 400);
  return result.data;
}

async function findMenuItem(id) {
  const [rows] = await pool.execute(
    `SELECT id, name, category, price, description, image_url, is_available
    FROM menu_items WHERE id = ?`,
    [id]
  );
  if (!rows[0]) throw new AppError('Menu item not found', 404);

  return toMenuItem(rows[0]);
}

export async function getMenuItems(req, res) {
  const { category, available } = menuQuerySchema.parse(req.query);

  const conditions = [];
  const params = [];

  if (category !== undefined) {
    conditions.push('category = ?');
    params.push(category);
  }

  if (available !== undefined) {
    conditions.push('is_available = ?');
    params.push(available === 'true' ? 1 : 0);
  }

  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';

  const [rows] = await pool.execute(
    `SELECT id, name, category, price, description, image_url, is_available
    FROM menu_items
    ${where}
    ORDER BY category, name`,
    params
  );

  const data = rows.map(toMenuItem);
  res.json({ success: true, count: data.length, data });
}

export async function createMenuItem(req, res) {
  const data = validate(createSchema, req.body);
  const keys = Object.keys(data);

  const [result] = await pool.execute(
    `INSERT INTO menu_items (${keys.map((k) => COLUMNS[k]).join(', ')})
    VALUES (${keys.map(() => '?').join(', ')})`,
    keys.map((k) => data[k])
  );

  res.status(201).json({ success: true, data: await findMenuItem(result.insertId) });
}

export async function updateMenuItem(req, res) {
  const id = validate(idSchema, req.params.id);
  const data = validate(updateSchema, req.body);
  const keys = Object.keys(data);

  await pool.execute(
    `UPDATE menu_items SET ${keys.map((k) => `${COLUMNS[k]} = ?`).join(', ')} WHERE id = ?`,
    [...keys.map((k) => data[k]), id]
  );

  res.json({ success: true, data: await findMenuItem(id) });
}

export async function deleteMenuItem(req, res) {
  const id = validate(idSchema, req.params.id);

  try {
    const [result] = await pool.execute('DELETE FROM menu_items WHERE id = ?', [id]);
    if (!result.affectedRows) throw new AppError('Menu item not found', 404);
  } catch (error) {
    if (error.code === 'ER_ROW_IS_REFERENCED_2') {
      throw new AppError(
        'This item is used by existing records and cannot be deleted. Set isAvailable: false instead.',
        409
      );
    }
    throw error;
  }

  res.json({ success: true, message: 'Menu item deleted' });
}