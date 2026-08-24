import express from 'express';
import { config } from '#config';
import { NotFoundException } from '#errors';
import { errorHandler } from '#middlewares';
import { router as apiRouter } from './routes/index.js';

const app = express();

app.use(express.json());
app.use('/api', apiRouter);

app.use('/api', (_req, _res, next) => {
  next(new NotFoundException());
});

app.use(errorHandler);

app.listen(config.PORT, () => {
  console.log(
    `[${config.NODE_ENV}] Server running at http://localhost:${config.PORT}`,
  );
});
