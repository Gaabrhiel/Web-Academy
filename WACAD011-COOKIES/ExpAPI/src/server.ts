import express from "express";
import { prisma } from "./prisma";

const app = express();
const PORT = 3000;

app.use(express.json());

// INDEX - Listar todos os produtos
app.get("/products", async (req, res) => {
  try {
    const products = await prisma.product.findMany();

    res.status(200).json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      mensagem: "Erro ao listar produtos."
    });
  }
});

// CREATE - Cadastrar um produto
app.post("/products", async (req, res) => {
  try {
    const { name, description, price, quantity } = req.body;

    const product = await prisma.product.create({
      data: {
        name,
        description,
        price,
        quantity
      }
    });

    res.status(201).json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      mensagem: "Erro ao cadastrar produto."
    });
  }
});

// READ - Consultar um produto pelo ID
app.get("/products/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ mensagem: "ID inválido." });
      return;
    }

    const product = await prisma.product.findUnique({
      where: { id }
    });

    if (!product) {
      res.status(404).json({
        mensagem: "Produto não encontrado."
      });
      return;
    }

    res.status(200).json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      mensagem: "Erro ao consultar produto."
    });
  }
});

// UPDATE - Atualizar um produto
app.put("/products/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ mensagem: "ID inválido." });
      return;
    }

    const existingProduct = await prisma.product.findUnique({
      where: { id }
    });

    if (!existingProduct) {
      res.status(404).json({
        mensagem: "Produto não encontrado."
      });
      return;
    }

    const { name, description, price, quantity } = req.body;

    const product = await prisma.product.update({
      where: { id },
      data: {
        name,
        description,
        price,
        quantity
      }
    });

    res.status(200).json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      mensagem: "Erro ao atualizar produto."
    });
  }
});

// DELETE - Excluir um produto
app.delete("/products/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ mensagem: "ID inválido." });
      return;
    }

    const existingProduct = await prisma.product.findUnique({
      where: { id }
    });

    if (!existingProduct) {
      res.status(404).json({
        mensagem: "Produto não encontrado."
      });
      return;
    }

    await prisma.product.delete({
      where: { id }
    });

    res.status(200).json({
      mensagem: "Produto excluído com sucesso."
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      mensagem: "Erro ao excluir produto."
    });
  }
});

// Rota inicial
app.get("/", (req, res) => {
  res.status(200).json({
    mensagem: "API de Produtos funcionando!"
  });
});

// Inicializar o servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});