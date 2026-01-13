import { Router } from 'express';
import { getAllSettings, getSetting, upsertSetting } from '../controllers/settingsController';
import auth from '../middleware/auth';
import adminOnly from '../middleware/admin';

const router = Router();

// public read
router.get('/', getAllSettings);
router.get('/:key', getSetting);

// protected write (admin)
router.post('/', auth as any, adminOnly, upsertSetting);

export default router;
