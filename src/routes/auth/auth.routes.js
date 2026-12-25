import { ERROR_MESSAGES } from '#constants';
import { NotFoundException, UnauthorizedException } from '#errors';
import { userRepository } from '#repositories';
import { comparePassword, generateAccessToken } from '#utils';
import express from 'express';

export const authRouter = express.Router();

authRouter.post('/login', async (req, res) => {
  const { email, password } = req.body ?? {};

  // email 기반으로 존재하는 유저인지 확인한다.
  const user = await userRepository.findByEmail(email);
  if (!user) {
    throw new NotFoundException(ERROR_MESSAGES.INVALID_CREDENTIALS);
  }

  // password가 일치하는지 확인한다.
  const isPasswordValid = await comparePassword(password, user.password);
  if (!isPasswordValid) {
    throw new UnauthorizedException(ERROR_MESSAGES.INVALID_CREDENTIALS);
  }

  const accessToken = generateAccessToken(user);
  const refreshToken = generateAccessToken(user);

  res.cookie('access_token', accessToken, {
    maxAge: 1000 * 60 * 15, // 15m
    path: '/',
  });
  res.cookie('refresh_token', refreshToken, {
    maxAge: 1000 * 60 * 60 * 24 * 7, // 7d
    path: '/',
  });

  const { password: _, ...rest } = user;
  res.json({ success: true, data: rest, accessToken });
});
