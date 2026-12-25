import express from 'express';
import cookieParser from 'cookie-parser';
import { config } from '#config';
import { errorHandler, authMiddleware } from '#middlewares';
import { router as apiRouter } from './routes/index.js';

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(authMiddleware);

app.use('/api', apiRouter);

app.use(errorHandler);

app.listen(config.PORT, () => {
  console.log(
    `[${config.NODE_ENV}] Server running at http://localhost:${config.PORT}`,
  );
});
