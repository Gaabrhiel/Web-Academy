import express, { type Request, type Response } from 'express';
import 'dotenv/config';

const app = express();

const PORT = Number(process.env.PORT) || 3333;

app.get('/', (req: Request, res: Response) => {
  res.send('Hello world!');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}.`);
});