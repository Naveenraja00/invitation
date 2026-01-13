import { Request, Response } from 'express';
import db from '../db';

export const listPosts = async (req: Request, res: Response) => {
  const rows = await db.listPosts(50);
  return res.json({ data: rows, error: null });
};

export const createPost = async (req: Request, res: Response) => {
  const user = (req as any).user;
  const { title, content } = req.body as { title?: string; content?: string };
  if (!user) return res.status(401).json({ data: null, error: ['Unauthorized'] });
  if (!title || !content) return res.status(400).json({ data: null, error: ['title and content required'] });

  const post = await db.createPost(user.id, title, content);
  return res.status(201).json({ data: post, error: null });
};

export const getPost = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const post = await db.getPost(id);
  if (!post) return res.status(404).json({ data: null, error: ['Not found'] });
  return res.json({ data: post, error: null });
};

export const addComment = async (req: Request, res: Response) => {
  const user = (req as any).user;
  const postId = Number(req.params.id);
  const { content } = req.body as { content?: string };
  if (!user) return res.status(401).json({ data: null, error: ['Unauthorized'] });
  if (!content) return res.status(400).json({ data: null, error: ['content required'] });

  const comment = await db.addComment(postId, user.id, content);
  return res.status(201).json({ data: comment, error: null });
};

export const listComments = async (req: Request, res: Response) => {
  const postId = Number(req.params.id);
  const rows = await db.listComments(postId);
  return res.json({ data: rows, error: null });
};

export const likePost = async (req: Request, res: Response) => {
  const user = (req as any).user;
  const postId = Number(req.params.id);
  if (!user) return res.status(401).json({ data: null, error: ['Unauthorized'] });

  const result = await db.toggleLike(postId, user.id);
  return res.json({ data: result, error: null });
};
