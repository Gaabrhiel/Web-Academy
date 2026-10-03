import express, { type Request, type Response } from 'express';
import 'dotenv/config';
import validateEnv from './utils/validateEnv.js';

validateEnv();

const app = express();

const PORT = Number(process.env.PORT);

app.get('/', (req: Request, res: Response) => {
  res.send('Hello world!');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}.`);
});
