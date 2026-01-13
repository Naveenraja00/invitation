import { Router } from 'express';
import userAuth from '../middleware/auth';
import postsRouter from './posts';

const router = Router();

router.get('/users/me', userAuth, (req, res) => res.json({ data: (req as any).user, error: null }));

router.use('/posts', postsRouter);

export default router;
