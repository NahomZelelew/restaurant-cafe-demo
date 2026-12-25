import QRCode from 'qrcode';
import { z } from 'zod';
import { AppError } from '../middleware/errorHandler.js';

const tableSchema = z
  .string()
  .regex(/^\d+$/)
  .transform(Number)
  .pipe(z.number().int().min(1).max(500));

export const getTableQr = async (req, res) => {
  const parsed = tableSchema.safeParse(req.params.tableNumber);
  if (!parsed.success) {
    throw new AppError('tableNumber must be an integer from 1 to 500', 400);
  }
  const tableNumber = parsed.data;

  const { format = 'json' } = req.query;
  if (format !== 'json' && format !== 'png') {
    throw new AppError("format must be 'json' or 'png'", 400);
  }

  const baseUrl = (
    process.env.FRONTEND_URL ||
    process.env.CORS_ORIGIN ||
    'http://localhost:5173'
  ).replace(/\/+$/, '');
  const targetUrl = `${baseUrl}/menu?table=${tableNumber}`;

  const options = { errorCorrectionLevel: 'H', margin: 4 };

  if (format === 'png') {
    const buffer = await QRCode.toBuffer(targetUrl, {
      ...options,
      type: 'png',
      width: 1000,
    });
    res
      .attachment(`table-${tableNumber}-qr.png`)
      .type('png')
      .send(buffer);
    return;
  }

  const qrDataUrl = await QRCode.toDataURL(targetUrl, {
    ...options,
    width: 400,
  });
  res.json({ success: true, tableNumber, targetUrl, qrDataUrl });
};
