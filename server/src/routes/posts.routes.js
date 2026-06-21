import express from 'express';

import { prisma } from '../prisma.js';
import { requireAuth } from '../middleware/auth.middleware.js';
import { asyncHandler } from '../middleware/errorHandler.middleware.js';

export const postsRoutes = express.Router();

postsRoutes.get(
  '/',
  asyncHandler(async (req, res) => {
    const posts = await prisma.post.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        title: true,
        content: true,
        createdAt: true,
        updatedAt: true,
        authorId: true
      }
    });
    res.json({ posts });
  })
);

postsRoutes.post(
  '/',
  requireAuth,
  asyncHandler(async (req, res) => {
    const { title, content } = req.body ?? {};
    if (!title || !content) {
      return res.status(400).json({ message: 'title and content are required' });
    }

    const post = await prisma.post.create({
      data: {
        title,
        content,
        authorId: req.user.id
      }
    });

    res.status(201).json({ post });
  })
);

postsRoutes.put(
  '/:id',
  requireAuth,
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { title, content } = req.body ?? {};

    const post = await prisma.post.findUnique({ where: { id } });
    if (!post) return res.status(404).json({ message: 'Post not found' });
    if (post.authorId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });

    const updated = await prisma.post.update({
      where: { id },
      data: { title: title ?? post.title, content: content ?? post.content }
    });

    res.json({ post: updated });
  })
);

postsRoutes.delete(
  '/:id',
  requireAuth,
  asyncHandler(async (req, res) => {
    const { id } = req.params;

    const post = await prisma.post.findUnique({ where: { id } });
    if (!post) return res.status(404).json({ message: 'Post not found' });
    if (post.authorId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });

    await prisma.post.delete({ where: { id } });
    res.status(204).send();
  })
);

