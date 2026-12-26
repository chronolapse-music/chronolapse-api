import type { Request, Response, NextFunction } from 'express';

import { AppError } from '../errors/app-error.js';

export function notFound(_req: Request, res: Response, next: NextFunction): void {
  next(new AppError(`Route ${_req.method} ${_req.path} not found`, 404, 'NOT_FOUND'));
}
