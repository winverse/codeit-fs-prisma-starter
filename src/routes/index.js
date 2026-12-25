import express from 'express';
import { userRouter } from './users.routes.js';
import { postRouter } from './posts.routes.js';
import { authRouter } from './auth/auth.routes.js';

export const router = express.Router();

router.get('/', (_req, res) => {
  res.json({ message: 'Hello, Prisma!' });
});

router.use('/users', userRouter);
router.use('/posts', postRouter);
router.use('/auth', authRouter);
