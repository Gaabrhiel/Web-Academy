import express from 'express';
import 'dotenv/config';
import validateEnv from './utils/validateEnv.js';
import logger from './middlewares/logger.js';
import routes from './routes/index.js';

validateEnv();

const app = express();

app.use(logger('simples'));
app.use(routes);

const PORT = Number(process.env.PORT);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}.`);
});
