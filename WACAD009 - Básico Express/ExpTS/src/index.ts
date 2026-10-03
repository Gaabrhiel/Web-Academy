import express, { type Request, type Response } from 'express';
import 'dotenv/config';
import validateEnv from './utils/validateEnv.js';
import logger from './middlewares/logger.js';

validateEnv();

const app = express();

app.use(logger('simples'));

const PORT = Number(process.env.PORT);

app.get('/', (req: Request, res: Response) => {
  res.send('Hello world!');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}.`);
});
