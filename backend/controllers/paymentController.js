import { z } from 'zod';
import { pool } from '../config/db.js';
import { AppError } from '../middleware/errorHandler.js';

const CHAPA_API = 'https://api.chapa.co/v1';

const initSchema = z.object({
  orderCode: z.string().trim().min(1).max(20).regex(/^[A-Za-z0-9_-]+$/),
  email: z.email().optional(),
});

const TX_REF_PATTERN = /^CHAPA-([A-Za-z0-9_-]{1,20})-\d{13}$/;
async function chapaRequest(path, options = {}) {
  const { CHAPA_SECRET_KEY } = process.env;
  if (!CHAPA_SECRET_KEY) throw new AppError('Payment service is not configured', 500);

  let response;
  let body;
  try {
    response = await fetch(`${CHAPA_API}${path}`, {
      ...options,
      headers: {
        Authorization: `Bearer ${CHAPA_SECRET_KEY}`,
        'Content-Type': 'application/json',
      },
      signal: AbortSignal.timeout(15_000),
    });
    body = await response.json();
  } catch {
    throw new AppError('Could not reach Chapa. Please try again.', 502);
  }

  if (!response.ok || body?.status !== 'success') {
    console.error('Chapa error:', response.status, body?.message);
    throw new AppError('Chapa could not process the request', 502);
  }
  return body;
}

function toLocalPhone(phone) {
  const local = String(phone ?? '').replace(/[\s-]/g, '').replace(/^\+?251/, '0');
  return /^0[79]\d{8}$/.test(local) ? local : undefined;
}

export async function initializeChapaPayment(req, res) {
  const parsed = initSchema.safeParse(req.body ?? {});
  if (!parsed.success) {
    throw new AppError(parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join(', '), 400);
  }
  const { orderCode, email } = parsed.data;

  if (!process.env.BACKEND_URL) throw new AppError('BACKEND_URL is not configured', 500);
  const backendUrl = process.env.BACKEND_URL.replace(/\/+$/, '');

  const [rows] = await pool.execute(
    `SELECT id, order_code, customer_name, phone, total_price, status, payment_status
    FROM orders WHERE order_code = ?`,
    [orderCode],
  );
  const order = rows[0];
  if (!order) throw new AppError('Order not found', 404);
  if (order.payment_status === 'PAID') throw new AppError('Order is already paid', 400);
  if (order.status === 'CANCELLED') throw new AppError('Order is cancelled', 400);

  const txRef = `CHAPA-${order.order_code}-${Date.now()}`;

  const [update] = await pool.execute(
    `UPDATE orders
        SET chapa_tx_ref = ?, payment_method = 'CHAPA', payment_status = 'PENDING'
      WHERE id = ? AND payment_status <> 'PAID'`,
    [txRef, order.id],
  );
  if (update.affectedRows === 0) throw new AppError('Order is already paid', 400);

  const [firstName, ...rest] = String(order.customer_name || 'Customer').trim().split(/\s+/);
  const verifyUrl = `${backendUrl}/api/payments/chapa/verify/${txRef}`;

  try {
    const result = await chapaRequest('/transaction/initialize', {
      method: 'POST',
      body: JSON.stringify({
        amount: String(order.total_price),
        currency: 'ETB',
        email,
        first_name: firstName,
        last_name: rest.join(' ') || undefined,
        phone_number: toLocalPhone(order.phone),
        tx_ref: txRef,
        callback_url: verifyUrl,
        return_url: verifyUrl, 
        customization: { title: 'Food Order', description: `Order ${order.order_code}` },
      }),
    });

    const checkoutUrl = result.data?.checkout_url;
    if (!checkoutUrl) throw new AppError('Chapa did not return a checkout URL', 502);

    res.status(200).json({ success: true, checkoutUrl, txRef });
  } catch (error) {
    await pool.execute(
      `UPDATE orders SET payment_status = 'FAILED'
        WHERE id = ? AND chapa_tx_ref = ? AND payment_status <> 'PAID'`,
      [order.id, txRef],
    );
    throw error;
  }
}

export async function verifyChapaPayment(req, res) {
  const txRef = req.params.txRef || req.body?.trx_ref || req.body?.tx_ref;
  const match = typeof txRef === 'string' ? TX_REF_PATTERN.exec(txRef) : null;
  if (!match) throw new AppError('Missing or invalid transaction reference', 400);
  const [rows] = await pool.execute(
    'SELECT id, order_code, total_price, payment_status, chapa_tx_ref FROM orders WHERE order_code = ?',
    [match[1]],
  );
  const order = rows[0];
  if (!order) throw new AppError('No order found for this transaction', 404);

  const reply = (paymentStatus) =>
    res.status(200).json({
      success: paymentStatus === 'PAID',
      orderCode: order.order_code,
      paymentStatus,
    });

  if (order.payment_status === 'PAID' && order.chapa_tx_ref === txRef) return reply('PAID');
  const { data } = await chapaRequest(`/transaction/verify/${encodeURIComponent(txRef)}`);
  if (data?.status !== 'success') {
    if (data?.status === 'failed') {
      const [result] = await pool.execute(
        `UPDATE orders SET payment_status = 'FAILED'
          WHERE id = ? AND chapa_tx_ref = ? AND payment_status <> 'PAID'`,
        [order.id, txRef],
      );
      if (result.affectedRows) return reply('FAILED');
    }
    return reply(order.payment_status);
  }

  if (
    data.tx_ref !== txRef ||
    data.currency !== 'ETB' ||
    !(Number(data.amount) >= Number(order.total_price))
  ) {
    console.error(`Payment mismatch for ${txRef}: ${data.amount} ${data.currency}`);
    throw new AppError('Payment details do not match the order', 400);
  }

  if (order.payment_status === 'PAID') {
    console.warn(`Possible double payment on ${order.order_code}: ${txRef}. Check for a refund.`);
    return reply('PAID');
  }

  await pool.execute(
    `UPDATE orders
        SET payment_status = 'PAID', payment_method = 'CHAPA', chapa_tx_ref = ?
      WHERE id = ? AND payment_status <> 'PAID'`,
    [txRef, order.id],
  );
  return reply('PAID');
}
