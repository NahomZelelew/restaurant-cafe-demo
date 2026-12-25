import { z } from 'zod';

export class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
  }
}

export function notFoundHandler(req, res) {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ success: false, message: err.message });
  }

  if (err instanceof z.ZodError) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: err.issues.map((issue) => ({
        field: issue.path.join('.') || '(root)',
        message: issue.message,
      })),
    });
  }

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ success: false, message: 'Malformed JSON in request body' });
  }

  const status = err.status ?? err.statusCode;
  if (status >= 400 && status < 500 && err.expose) {
    return res.status(status).json({ success: false, message: err.message });
  }
  console.error(err);
  const body = { success: false, message: 'Internal server error' };
  if (process.env.NODE_ENV !== 'production') {
    body.message = err.message || body.message;
    body.code = err.code;
    body.sqlMessage = err.sqlMessage;
    body.stack = err.stack;
  }
  res.status(500).json(body);
}
