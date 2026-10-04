import type { Request, Response } from 'express';

async function index(req: Request, res: Response) {
  const response = await fetch('http://localhost:3355/produtos');
  const produtos = await response.json();

  res.render('product/index', {
    produtos,
  });
}

async function create(req: Request, res: Response) {
  if (req.method === 'GET') {
    res.render('product/create');
  } else {
    const response = await fetch('http://localhost:3355/produtos');
    const produtos = (await response.json()) as Array<{
      id: number | string;
    }>;

    const ids = produtos
      .map((produto) => Number(produto.id))
      .filter((id) => !Number.isNaN(id));

    const nextId = ids.length > 0 ? Math.max(...ids) + 1 : 1;

    const product = {
      id: nextId,
      nome: req.body.nome,
      preco: Number(req.body.preco),
      estoque: Number(req.body.estoque),
    };

    await fetch('http://localhost:3355/produtos', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(product),
    });

    res.redirect('/product');
  }
}

async function read(req: Request, res: Response) {
  const { id } = req.params;

  const response = await fetch(`http://localhost:3355/produtos/${id}`);
  const produto = await response.json();

  res.render('product/read', {
    produto,
  });
}

async function update(req: Request, res: Response) {
  const { id } = req.params;

  if (req.method === 'GET') {
    const response = await fetch(`http://localhost:3355/produtos/${id}`);
    const produto = await response.json();

    res.render('product/update', {
      produto,
    });
  } else {
    const product = {
      nome: req.body.nome,
      preco: Number(req.body.preco),
      estoque: Number(req.body.estoque),
    };

    await fetch(`http://localhost:3355/produtos/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(product),
    });

    res.redirect('/product');
  }
}

async function remove(req: Request, res: Response) {
  const { id } = req.params;

  await fetch(`http://localhost:3355/produtos/${id}`, {
    method: 'DELETE',
  });

  res.redirect('/product');
}

export default {
  index,
  read,
  create,
  update,
  remove,
};
