import { ERROR_MESSAGES } from '#constants';
import { UnauthorizedException } from '#errors';
import { verifyAccessToken } from '#utils';

export function authMiddleware(req, res, next) {
  try {
    const token = req.cookies['access_token'];
    const payload = verifyAccessToken(token);
    if (!payload || !Number.isInteger(payload.userId)) {
      throw new UnauthorizedException(ERROR_MESSAGES.ACCESS_TOKEN_REQUIRED);
    }
    req.loggedUser = payload;
  } catch {
    req.loggedUser = null;
  }

  next();
}
