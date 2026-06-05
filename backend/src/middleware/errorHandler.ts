import { Request, Response, NextFunction } from 'express';

interface ErrorWithStatus extends Error {
  status?: number;
}

export const errorHandler = (
  error: ErrorWithStatus,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const status = error.status || 500;
  const message = error.message || 'Erro interno do servidor';

  console.error(`[ERROR] ${status}: ${message}`);

  res.status(status).json({
    error: message,
    status,
    timestamp: new Date().toISOString(),
  });
};
