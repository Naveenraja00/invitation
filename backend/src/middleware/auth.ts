import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import db from '../db';

const JWT_SECRET = process.env.JWT_SECRET || 'change_me';

export interface AuthRequest extends Request {
  user?: any;
}

export default async function authMiddleware(req: AuthRequest, res: Response, next: NextFunction) {
  const auth = (req.headers['authorization'] as string) || (req.headers['x-access-key'] as string);
  if (!auth) {
    return res.status(401).json({ data: null, error: ['Missing authorization'] });
  }

  let token = auth;
  if (typeof auth === 'string' && auth.startsWith('Bearer ')) {
    token = auth.slice(7);
  }

  try {
    const payload: any = jwt.verify(token, JWT_SECRET);
    const user = await db.getUserById(payload.sub);
    if (!user) {
      return res.status(401).json({ data: null, error: ['Invalid token user'] });
    }

    req.user = { id: user.id, name: user.name, email: user.email, role: user.role };
    next();
  } catch (err: any) {
    // eslint-disable-next-line no-console
    console.warn('auth error', err.message);
    return res.status(401).json({ data: null, error: ['Invalid token'] });
  }
}
