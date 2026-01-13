import { Request, Response, NextFunction } from 'express';

export default function adminOnly(req: Request, res: Response, next: NextFunction) {
  const user = (req as any).user;
  if (!user) return res.status(401).json({ data: null, error: ['Unauthorized'] });
  if (user.role !== 'admin') return res.status(403).json({ data: null, error: ['Admin required'] });
  return next();
}
