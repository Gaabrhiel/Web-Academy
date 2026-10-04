import express from 'express';
import 'dotenv/config';
import { engine } from 'express-handlebars';
import { listTechnologies } from './views/helpers/helpers.js';
import validateEnv from './utils/validateEnv.js';
import logger from './middlewares/logger.js';
import routes from './routes/index.js';

validateEnv();

const app = express();

app.use(express.static('public'));

app.engine(
  'handlebars',
  engine({
    helpers: {
      listTechnologies,
    },
    defaultLayout: 'main',
  }),
);

app.set('view engine', 'handlebars');
app.set('views', './src/views');

app.use(logger('simples'));

app.use(express.urlencoded({ extended: false }));

app.use(routes);

const PORT = Number(process.env.PORT);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}.`);
});
