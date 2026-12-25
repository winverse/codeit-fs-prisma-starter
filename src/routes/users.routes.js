import express from 'express';
import { UserRepository, userRepository } from '#repositories';
import { ERROR_MESSAGES, HTTP_STATUS } from '#constants';
import {
  BadRequestException,
  ConflictException,
  NotFoundException,
} from '#errors';

export const userRouter = express.Router();

userRouter.get('/', async (req, res) => {
  const users = await userRepository.findAll();

  res.status(200).json({
    success: true,
    data: users,
  });
});

userRouter.get('/my-page', async (req, res) => {
  const profile = await userRepository.findById(req.loggedUser.userId);
  res.json({ success: true, data: profile });
});

userRouter.get('/:userId', async (req, res) => {
  const { userId } = req.params;
  const user = await userRepository.findById(userId);

  res.json({ success: true, data: user });
});

userRouter.post('/', async (req, res) => {
  const { email, name } = req.body ?? {};

  if (!email || !name) {
    throw new BadRequestException('필수 정보가 누락 되었습니다.');
  }

  const exists = await userRepository.findByEmail(email); // DB 조회
  if (exists) {
    throw new ConflictException('이메일이 중복 되었습니다.');
  }

  const user = await userRepository.create({ email, name }); // DB 생성
  res.status(HTTP_STATUS.CREATED).json({ success: true, data: user });
});

userRouter.patch('/:userId', async (req, res) => {
  const { userId } = req.params;
  const { email, name } = req.body ?? {};

  if (!email || !name) {
    throw new BadRequestException('필수 정보가 누락 되었습니다.');
  }

  const exists = await userRepository.findByEmail(email);
  if (exists) {
    throw new ConflictException('이메일이 중복 되었습니다.');
  }

  const updated = await userRepository.update(userId, { email, name });
  res.json({
    success: true,
    data: updated,
  });
});

userRouter.delete('/:userId', async (req, res) => {
  const { userId } = req.params;
  await userRepository.remove(userId);
  res.sendStatus(HTTP_STATUS.OK);
});

userRouter.get('/:userId/posts', async (req, res) => {
  const { userId } = req.params;

  if (!userId) {
    throw new BadRequestException(ERROR_MESSAGES.REQUIRED_USER_ID);
  }

  const user = await userRepository.findById(userId);

  if (!user) {
    throw new NotFoundException(ERROR_MESSAGES.USER_NOT_FOUND);
  }

  const data = await userRepository.findWithPosts(userId);

  res.status(HTTP_STATUS.OK).json({
    success: true,
    data,
  });
});
