import { isDevelopment } from '#config';
import { HTTP_STATUS } from '#constants';
import { HttpException } from '#errors';

export const errorHandler = (error, _req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  console.error('error', error);

  if (
    error instanceof SyntaxError &&
    error.status === HTTP_STATUS.BAD_REQUEST
  ) {
    return res.status(HTTP_STATUS.BAD_REQUEST).json({
      success: false,
      message: '요청 본문이 올바른 JSON 형식이 아닙니다.',
    });
  }

  if (error instanceof HttpException) {
    return res.status(error.statusCode).json({
      ...(error.details ?? {}),
      success: false,
      message: error.message,
    });
  }

  const result = {
    success: false,
    message: 'Internal Server Error',
  };

  if (isDevelopment) {
    result.details = {
      name: error.name,
      message: error.message,
      stack: error.stack,
    };
  }

  return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json(result);
};
