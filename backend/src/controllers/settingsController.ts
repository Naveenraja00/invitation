import { Request, Response } from 'express';
import db from '../db';

export const getAllSettings = async (req: Request, res: Response) => {
  const out = await db.getSettings();
  // merge env defaults if present
  if (process.env.DEFAULT_INVITATION) {
    try { out['invitation'] = JSON.parse(process.env.DEFAULT_INVITATION); } catch { out['invitation'] = process.env.DEFAULT_INVITATION; }
  }
  return res.json({ data: out, error: null });
};

export const getSetting = async (req: Request, res: Response) => {
  const key = req.params.key;
  const row = await db.getSetting(key);
  if (row === null) return res.status(404).json({ data: null, error: ['Not found'] });
  return res.json({ data: row, error: null });
};

export const upsertSetting = async (req: Request, res: Response) => {
  const { key, value } = req.body as { key?: string; value?: any };
  if (!key) return res.status(400).json({ data: null, error: ['key required'] });
  const out = await db.upsertSetting(key, value);
  return res.json({ data: out, error: null });
};
