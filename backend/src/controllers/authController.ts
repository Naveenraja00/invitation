import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import db from '../db';

const JWT_SECRET = process.env.JWT_SECRET || 'change_me';
const JWT_EXPIRES = '7d';

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body as { name?: string; email?: string; password?: string };
    if (!email || !password) {
      return res.status(400).json({ data: null, error: ['email and password required'] });
    }

    const hashed = bcrypt.hashSync(password, 10);
    const u = await db.createUser({ name: name ?? undefined, email, password: hashed });
    const token = jwt.sign({ sub: u.id, email: u.email }, JWT_SECRET, { expiresIn: JWT_EXPIRES });
    const user = { id: u.id, name: u.name, email: u.email };
    return res.status(201).json({ data: { user, token }, error: null });
  } catch (err: any) {
    if (err && err.message && String(err.message).includes('unique')) {
      return res.status(409).json({ data: null, error: ['Email already exists'] });
    }
    // eslint-disable-next-line no-console
    console.error(err);
    return res.status(500).json({ data: null, error: ['Internal server error'] });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body as { email?: string; password?: string };
    if (!email || !password) {
      return res.status(400).json({ data: null, error: ['email and password required'] });
    }

    const user = await db.getUserByEmail(email);
    if (!user) {
      return res.status(401).json({ data: null, error: ['Invalid credentials'] });
    }

    const ok = bcrypt.compareSync(password, user.password);
    if (!ok) {
      return res.status(401).json({ data: null, error: ['Invalid credentials'] });
    }

    const token = jwt.sign({ sub: user.id, email: user.email }, JWT_SECRET, { expiresIn: JWT_EXPIRES });
    delete user.password;

    return res.json({ data: { user, token }, error: null });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error(err);
    return res.status(500).json({ data: null, error: ['Internal server error'] });
  }
};
