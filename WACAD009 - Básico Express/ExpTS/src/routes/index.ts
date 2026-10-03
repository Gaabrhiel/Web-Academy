import { Router } from 'express';
import { loremIpsum } from 'lorem-ipsum';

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

export default router;
