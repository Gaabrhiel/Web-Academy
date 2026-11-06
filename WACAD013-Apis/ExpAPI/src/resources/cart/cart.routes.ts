
import { Router, Request, Response } from "express";
import { prisma } from "../../prisma";
import { isAuth } from "../../middlewares/isAuth";

const router = Router();

// Todas as rotas do carrinho exigem autenticação.
router.use(isAuth);

// LAB 04 - Adicionar produto ao carrinho
router.post("/items", async (req: Request, res: Response) => {
  try {
    const { productId, quantity } = req.body;

    if (
      !Number.isInteger(productId) ||
      productId <= 0 ||
      !Number.isInteger(quantity) ||
      quantity <= 0
    ) {
      res.status(400).json({
        mensagem: "Informe productId e quantity como inteiros positivos."
      });
      return;
    }

    const product = await prisma.product.findUnique({
      where: { id: productId }
    });

    if (!product) {
      res.status(404).json({
        mensagem: "Produto não encontrado."
      });
      return;
    }

    const cart = req.session.cart ?? [];

    const existingItem = cart.find(
      (item) => item.productId === productId
    );

    const newQuantity = (existingItem?.quantity ?? 0) + quantity;

    if (newQuantity > product.quantity) {
      res.status(400).json({
        mensagem: "Quantidade solicitada maior que o estoque disponível."
      });
      return;
    }

    if (existingItem) {
      existingItem.quantity = newQuantity;
    } else {
      cart.push({ productId, quantity });
    }

    req.session.cart = cart;

    res.status(200).json({
      mensagem: "Produto adicionado ao carrinho.",
      cart
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      mensagem: "Erro ao adicionar produto ao carrinho."
    });
  }
});

// LAB 04 - Consultar carrinho
router.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    cart: req.session.cart ?? []
  });
});

// LAB 04 - Finalizar compra
router.post("/checkout", async (req: Request, res: Response) => {
  const cart = req.session.cart ?? [];
  const userId = req.session.userId;

  if (!userId) {
    res.status(401).json({
      mensagem: "Faça login para finalizar a compra."
    });
    return;
  }

  if (cart.length === 0) {
    res.status(400).json({
      mensagem: "O carrinho está vazio."
    });
    return;
  }

  try {
    const purchase = await prisma.$transaction(async (tx) => {
      const items: {
        productId: number;
        quantity: number;
        unitPrice: number;
      }[] = [];

      for (const item of cart) {
        const product = await tx.product.findUnique({
          where: { id: item.productId }
        });

        if (!product) {
          throw new Error(
            `Produto ${item.productId} não encontrado.`
          );
        }

        if (product.quantity < item.quantity) {
          throw new Error(
            `Estoque insuficiente para ${product.name}.`
          );
        }

        // Atualiza o estoque somente se ainda houver quantidade.
        const updated = await tx.product.updateMany({
          where: {
            id: product.id,
            quantity: { gte: item.quantity }
          },
          data: {
            quantity: { decrement: item.quantity }
          }
        });

        if (updated.count !== 1) {
          throw new Error(
            `Estoque insuficiente para ${product.name}.`
          );
        }

        items.push({
          productId: product.id,
          quantity: item.quantity,
          unitPrice: product.price
        });
      }

      return tx.purchase.create({
        data: {
          userId,
          items: {
            create: items
          }
        },
        include: {
          items: true
        }
      });
    });

    // Limpa o carrinho somente após a compra ser registrada.
    req.session.cart = [];

    res.status(201).json({
      mensagem: "Compra finalizada com sucesso.",
      purchase
    });
  } catch (error) {
    console.error(error);

    res.status(400).json({
      mensagem:
        error instanceof Error
          ? error.message
          : "Não foi possível finalizar a compra."
    });
  }
});

export default router;
