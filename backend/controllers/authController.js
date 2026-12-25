import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { pool } from '../config/db.js';
import { AppError } from '../middleware/errorHandler.js';

const loginSchema = z.strictObject({
  email: z.string().trim().toLowerCase().pipe(z.email()),
  password: z.string().min(1).max(72), 
});

const DUMMY_HASH = bcrypt.hashSync('not-a-real-password', 12);

export async function login(req, res) {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) throw new AppError('Invalid email or password format', 400);

  const { email, password } = parsed.data;
  const [rows] = await pool.execute(
    'SELECT id, password_hash, role FROM admins WHERE email = ? LIMIT 1',
    [email]
  );
  const admin = rows[0];
  const passwordMatches = await bcrypt.compare(password, admin?.password_hash ?? DUMMY_HASH);

  if (!admin || !passwordMatches) throw new AppError('Invalid credentials', 401);

  const token = jwt.sign({ role: admin.role }, process.env.JWT_SECRET, {
    algorithm: 'HS256',
    subject: String(admin.id),
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  });

  res.json({ success: true, token });
}
