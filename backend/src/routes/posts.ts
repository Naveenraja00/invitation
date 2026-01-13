import { Router } from 'express';
import auth from '../middleware/auth';
import { listPosts, createPost, getPost, addComment, listComments, likePost } from '../controllers/postsController';

const router = Router();

router.get('/', listPosts);
router.post('/', auth, createPost);
router.get('/:id', getPost);

router.post('/:id/comments', auth, addComment);
router.get('/:id/comments', listComments);

router.post('/:id/like', auth, likePost);

export default router;
