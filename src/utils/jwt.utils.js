import { config } from '#config';
import jwt from 'jsonwebtoken';

export function generateAccessToken(user) {
  return jwt.sign({ userId: user.id }, config.JWT_ACCESS_SECRET, {
    algorithm: 'HS256',
    expiresIn: '15m',
  });
}

export function verifyAccessToken(token) {
  try {
    return jwt.verify(token, config.JWT_ACCESS_SECRET, {
      algorithms: ['HS256'],
    });
  } catch {
    return null;
  }
}

