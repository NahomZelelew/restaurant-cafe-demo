import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import mysql from 'mysql2/promise';

dotenv.config({ path: fileURLToPath(new URL('../.env', import.meta.url)), quiet: true });

const missing = ['DB_HOST', 'DB_USER', 'DB_NAME'].filter((key) => !process.env[key]);
if (missing.length) {
  console.error(`[db] Missing environment variables: ${missing.join(', ')}. Copy .env.example to .env.`);
  process.exit(1);
}

const TIMEZONE = process.env.DB_TIMEZONE || '+03:00';

export const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD ?? '',
  database: process.env.DB_NAME,
  charset: 'utf8mb4_unicode_ci',
  waitForConnections: true,
  connectionLimit: Number(process.env.DB_CONNECTION_LIMIT) || 10,
  queueLimit: Number(process.env.DB_QUEUE_LIMIT) || 100,
  connectTimeout: 10_000,
  enableKeepAlive: true,
  timezone: TIMEZONE,
  dateStrings: ['DATE'],
});

pool.on('connection', (connection) => {
  connection.query('SET time_zone = ?', [TIMEZONE], (error) => {
    if (error) {
      console.error(`[db] Could not set session time zone: ${error.message}`);
      connection.destroy();
    }
  });
});

const HINTS = {
  ECONNREFUSED: 'MySQL is not running, or DB_HOST/DB_PORT is wrong.',
  ER_ACCESS_DENIED_ERROR: 'Check DB_USER and DB_PASSWORD.',
  ER_BAD_DB_ERROR: 'Database not found. Run database/schema.sql first.',
  ENOTFOUND: 'DB_HOST could not be resolved.',
  ETIMEDOUT: 'Connection timed out. Check the host and firewall.',
};

export async function closePool() {
  await pool.end();
}

export async function testConnection() {
  try {
    const [rows] = await pool.query('SELECT DATABASE() AS db, VERSION() AS version');
    console.log(`[db] Connected to "${rows[0].db}" (server ${rows[0].version})`);
  } catch (error) {
    console.error(`[db] FATAL: connection failed (${error.code ?? 'UNKNOWN'}): ${error.message}`);
    if (HINTS[error.code]) console.error(`[db] Hint: ${HINTS[error.code]}`);
    await pool.end().catch(() => {});
    process.exit(1);
  }
}
