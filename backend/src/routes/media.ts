import { Router } from 'express';
import auth from '../middleware/auth';
import { upload } from '../utils/upload';
import db from '../db';
import path from 'path';

const router = Router();

router.post('/', auth, upload.single('file'), async (req, res) => {
  // @ts-ignore
  const user = (req as any).user;
  // @ts-ignore
  const file = req.file;
  if (!file) return res.status(400).json({ data: null, error: ['file required'] });

  const m = await db.createMedia(user?.id ?? null, file.filename, file.mimetype, file.size);
  const url = `${process.env.BASE_URL ?? ''}/uploads/${path.basename(file.filename)}`;
  return res.status(201).json({ data: { ...m, url }, error: null });
});

export default router;
