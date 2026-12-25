import { z } from 'zod';
import { pool } from '../config/db.js';
import { AppError } from '../middleware/errorHandler.js';

const STATUSES = ['PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED'];

const todayInEAT = () =>
  new Date(Date.now() + 3 * 60 * 60 * 1000).toISOString().slice(0, 10);

const createSchema = z.object({
  customerName: z.string().trim().min(2).max(100),
  phone: z
    .string()
    .trim()
    .max(20)
    .regex(/^\+?[0-9\s-]{7,}$/, 'Invalid phone number'),
  date: z.iso
    .date('Date must be a valid date in YYYY-MM-DD format')
    .refine((value) => value >= todayInEAT(), 'Date cannot be in the past'),
  time: z
    .string()
    .regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Time must be HH:MM (24-hour)'),
  guests: z.number().int().min(1).max(50),
  notes: z.string().trim().max(500).nullish(),
});

const listSchema = z.object({
  date: z.iso.date('date must be YYYY-MM-DD').optional(),
  status: z.enum(STATUSES).optional(),
});

const statusSchema = z.object({ status: z.enum(STATUSES) });

const idSchema = z.coerce.number().int().positive();

const SELECT_RESERVATION = `
  SELECT
    id,
    customer_name AS customerName,
    phone,
    DATE_FORMAT(reservation_date, '%Y-%m-%d') AS date,
    TIME_FORMAT(reservation_time, '%H:%i') AS time,
    guests,
    notes,
    status
  FROM reservations
`;

const validate = (schema, data) => {
  const result = schema.safeParse(data);
  if (!result.success) {
    const message = result.error.issues
      .map((issue) => `${issue.path.join('.') || 'value'}: ${issue.message}`)
      .join('; ');
    throw new AppError(message, 400);
  }
  return result.data;
};

export const createReservation = async (req, res) => {
  const { customerName, phone, date, time, guests, notes } = validate(
    createSchema,
    req.body ?? {}
  );
  const cleanNotes = notes || null;

  const [result] = await pool.execute(
    `INSERT INTO reservations
      (customer_name, phone, reservation_date, reservation_time, guests, notes, status)
      VALUES (?, ?, ?, ?, ?, ?, 'PENDING')`,
    [customerName, phone, date, time, guests, cleanNotes]
  );

  res.status(201).json({
    success: true,
    data: {
      id: result.insertId,
      customerName,
      phone,
      date,
      time,
      guests,
      notes: cleanNotes,
      status: 'PENDING',
    },
  });
};

export const getReservations = async (req, res) => {
  const query = Object.fromEntries(
    Object.entries(req.query).filter(([, value]) => value !== '')
  );
  const { date, status } = validate(listSchema, query);

  const conditions = [];
  const params = [];
  if (date) {
    conditions.push('reservation_date = ?');
    params.push(date);
  }
  if (status) {
    conditions.push('status = ?');
    params.push(status);
  }
  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';

  const [rows] = await pool.execute(
    `${SELECT_RESERVATION} ${where}
    ORDER BY reservation_date ASC, reservation_time ASC`,
    params
  );

  res.json({ success: true, data: rows });
};

export const updateReservationStatus = async (req, res) => {
  const id = validate(idSchema, req.params.id);
  const { status } = validate(statusSchema, req.body ?? {});

  await pool.execute('UPDATE reservations SET status = ? WHERE id = ?', [
    status,
    id,
  ]);

  const [rows] = await pool.execute(`${SELECT_RESERVATION} WHERE id = ?`, [id]);
  if (rows.length === 0) {
    throw new AppError('Reservation not found', 404);
  }

  res.json({ success: true, data: rows[0] });
};
