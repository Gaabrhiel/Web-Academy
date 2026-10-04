import { Router } from 'express';
import { loremIpsum } from 'lorem-ipsum';
import { hb1, hb2, hb3, hb4 } from '../controllers/main.js';
import productRoutes from './product.js';

const router = Router();

router.get('/', (req, res) => {
  res.send('Hello world!');
});

router.get('/lorem/:quantidade', (req, res) => {
  const quantidade = Number(req.params.quantidade);

  const texto = loremIpsum({
    count: quantidade,
    units: 'paragraphs',
  });

  res.send(texto);
});

router.get('/hb1', hb1);
router.get('/hb2', hb2);
router.get('/hb3', hb3);
router.get('/hb4', hb4);

router.use(productRoutes);

export default router;
