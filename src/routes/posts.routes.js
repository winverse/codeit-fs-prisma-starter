// 파일: src/routes/posts.routes.js
import express from 'express';
import { ERROR_MESSAGES, HTTP_STATUS } from '#constants';
import { BadRequestException, NotFoundException } from '#errors';
import { postRepository } from '#repositories';

export const postRouter = express.Router();

postRouter.get('/', async (req, res) => {
  //   const { limit = 10, page = 1, published } = req.query;
  const page = Number(req.query.page ?? 1);
  const limit = Number(req.query.limit ?? 10);
  const published = req.query.published
    ? req.query.published === 'true'
    : undefined;

  const posts = await postRepository.findAll({
    page,
    limit,
    published,
    include: { author: true },
  });
  return res.status(HTTP_STATUS.OK).json({ success: true, data: posts });
});

postRouter.get('/:postId', async (req, res) => {
  const post = await postRepository.findById(req.params.postId, {
    author: true,
  });

  if (!post) {
    throw new NotFoundException(ERROR_MESSAGES.POST_NOT_FOUND);
  }

  return res.status(HTTP_STATUS.OK).json({ success: true, data: post });
});

postRouter.post('/', async (req, res) => {
  const { title, content, published, authorId } = req.body ?? {};
  if (!title || !authorId) {
    throw new BadRequestException(ERROR_MESSAGES.TITLE_AND_AUTHOR_ID_REQUIRED);
  }

  const post = await postRepository.create({
    title,
    content,
    published: published ?? false,
    authorId: Number(authorId),
  });
  return res.status(HTTP_STATUS.CREATED).json({ success: true, data: post });
});

postRouter.patch('/:postId', async (req, res) => {
  const post = await postRepository.update(req.params.postId, req.body);
  return res.status(HTTP_STATUS.OK).json({ success: true, data: post });
});

postRouter.delete('/:postId', async (req, res) => {
  await postRepository.remove(req.params.postId);
  return res.sendStatus(HTTP_STATUS.NO_CONTENT);
});
