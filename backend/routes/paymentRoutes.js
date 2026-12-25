import { Router } from 'express';
import { z } from 'zod';
import { pool } from '../config/db.js';
import { AppError } from '../middleware/errorHandler.js';
import {
  initializeChapaPayment,
  verifyChapaPayment,
} from '../controllers/paymentController.js';

const router = Router();
router.post('/chapa/init', initializeChapaPayment);
router.post('/chapa/webhook', verifyChapaPayment);
router.get('/chapa/verify/:txRef', verifyChapaPayment);

if (process.env.NODE_ENV !== 'production') {
  const demoPaySchema = z.object({
    orderCode: z.string().trim().min(1).max(20),
    provider: z.enum(['TELEBIRR', 'CBE_BIRR', 'CHAPA']).default('TELEBIRR'),
  });

  router.post('/demo/pay', async (req, res) => {
    const parsed = demoPaySchema.safeParse(req.body ?? {});
    if (!parsed.success) {
      throw new AppError('Provide a valid orderCode', 400);
    }

    const { orderCode, provider } = parsed.data;
    const mockTxRef = `${provider}-${orderCode}-${Date.now()}`;
    const [result] = await pool.execute(
      `UPDATE orders
          SET payment_status = 'PAID',
              payment_method = 'CHAPA',
              chapa_tx_ref = ?
        WHERE order_code = ? AND status <> 'CANCELLED'`,
      [mockTxRef, orderCode]
    );
    if (result.affectedRows === 0) {
      throw new AppError('Order not found or already cancelled', 404);
    }
    res.json({
      success: true,
      message: `Payment verified via ${provider} (Demo Mode)`,
      orderCode,
      paymentStatus: 'PAID',
      txRef: mockTxRef,
    });
  });
}

export default router;