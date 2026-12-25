import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { pool } from '../config/db.js';

const EMAIL = 'admin@demo.com';
const PASSWORD = 'password123';

try {
  if (process.env.NODE_ENV === 'production') {
    throw new Error('Refusing to seed a demo password in production.');
  }
  const passwordHash = await bcrypt.hash(PASSWORD, 12);
  const [result] = await pool.execute(
    `INSERT INTO admins (email, password_hash, role SELECT ?, ?, 'superadmin' FROM DUAL
    WHERE NOT EXISTS (SELECT 1 FROM admins WHERE email = ?)`,
    [EMAIL, passwordHash, EMAIL]
  );

  console.log(result.affectedRows ? `Created admin ${EMAIL}` : `Admin ${EMAIL} already exists, unchanged`);
} catch (error) {
  console.error('Seeding failed:', error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
