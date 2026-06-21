import jwt from 'jsonwebtoken';
import { asyncHandler } from './errorHandler.middleware.js';
import { prisma } from '../prisma.js';

export const requireAuth = asyncHandler(async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Missing/invalid Authorization header' });
  }

  const token = authHeader.slice('Bearer '.length);

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    // optional: ensure user still exists
    const user = await prisma.user.findUnique({ where: { id: payload.sub } });
    if (!user) {
      return res.status(401).json({ message: 'Invalid token user' });
    }

    req.user = { id: user.id, email: user.email };
    return next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid/expired token' });
  }
});

