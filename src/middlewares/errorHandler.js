import { ZodError } from 'zod';
import { AppError } from '../errors/AppError.js';

export function errorHandler(error, _req, res, _next) {
  if (res.headersSent) {
    return;
  }

  if (error instanceof ZodError) {
    return res.status(400).json({
      success: false,
      data: null,
      message: 'Input tidak valid.',
    });
  }

  if (error instanceof AppError) {
    return res.status(error.status).json({
      success: false,
      data: null,
      message: error.message,
    });
  }

  if (error instanceof SyntaxError && 'body' in error) {
    return res.status(400).json({
      success: false,
      data: null,
      message: 'Format JSON tidak valid.',
    });
  }

  console.error('Unhandled request error:', error);
  return res.status(500).json({
    success: false,
    data: null,
    message: 'Terjadi kesalahan internal.',
  });
}
