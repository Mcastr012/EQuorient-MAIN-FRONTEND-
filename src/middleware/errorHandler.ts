import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { AppError } from '../utils/AppError';
import { MongooseError } from '../types';

const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  next: NextFunction
): void => {
  const timestamp = new Date().toISOString();
  console.error(
    JSON.stringify({
      timestamp,
      method: req.method,
      path: req.path,
      errorName: err.name,
      message: err.message,
      stack: process.env['NODE_ENV'] !== 'production' ? err.stack : undefined,
    })
  );

  // Zod validation error
  if (err instanceof ZodError) {
    res.status(400).json({
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Validation failed',
        details: err.errors,
      },
    });
    return;
  }

  // App error hierarchy (NotFoundError, ConflictError, ServiceError, AppError)
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      error: {
        code: err.code,
        message: err.message,
      },
    });
    return;
  }

  // Mongoose errors (third-party, no clean instanceof without importing mongoose)
  const mongoErr = err as MongooseError;

  // Mongoose validation error
  if (err.name === 'ValidationError' && mongoErr.errors) {
    const details = Object.values(mongoErr.errors).map((e) => e.message);
    res.status(400).json({
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Validation failed',
        details,
      },
    });
    return;
  }

  // Mongoose duplicate key error
  const mongoCodeErr = err as MongooseError & { code?: number };
  if (mongoCodeErr.code === 11000) {
    const field = Object.keys(mongoErr.keyValue ?? {})[0] ?? 'field';
    res.status(409).json({
      error: {
        code: 'DUPLICATE_ERROR',
        message: `${field} already exists`,
      },
    });
    return;
  }

  // Mongoose cast error (invalid ObjectId)
  if (err.name === 'CastError') {
    res.status(400).json({
      error: {
        code: 'INVALID_ID',
        message: 'Invalid ID format',
      },
    });
    return;
  }

  // Default server error
  res.status(500).json({
    error: {
      code: 'INTERNAL_ERROR',
      message: process.env['NODE_ENV'] === 'production' ? 'Internal server error' : err.message,
    },
  });
};

export default errorHandler;
