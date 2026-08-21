import express from 'express';
import { config } from '#config';

const app = express();

app.use(express.json());

app.get('/', (_req, res) => {
  res.send('Hello, Prisma!');
});

app.listen(config.PORT, () => {
  console.log(
    `[${config.NODE_ENV}] Server running at http://localhost:${config.PORT}`,
  );
});
