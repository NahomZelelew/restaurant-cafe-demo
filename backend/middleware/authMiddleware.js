import jwt from 'jsonwebtoken';
import { pool } from '../config/db.js';
import { AppError } from './errorHandler.js';

export async function protectAdmin(req, res, next) {
  const [scheme, token, extra] = (req.get('authorization') ?? '').split(' ');
  if (scheme !== 'Bearer' || !token || extra) {
    throw new AppError('Unauthorized', 401);
  }

  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] });
  } catch {
    throw new AppError('Unauthorized', 401);
  }

  const [rows] = await pool.execute(
    'SELECT id, email, role FROM admins WHERE id = ? LIMIT 1',
    [payload.sub ?? null]
  );
  if (!rows[0]) throw new AppError('Unauthorized', 401);

  req.admin = rows[0];
  next();
}
