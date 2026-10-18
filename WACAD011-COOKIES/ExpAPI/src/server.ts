
import express from "express";
import { prisma } from "./prisma";
import {
  createProductSchema,
  updateProductSchema,
  productIdSchema
} from "./validators/product.validator";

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
    const { error, value } = createProductSchema.validate(req.body, {
      abortEarly: false
    });

    if (error) {
      res.status(400).json({
        mensagem: "Dados inválidos.",
        erros: error.details.map((detail) => detail.message)
      });
      return;
    }

    const product = await prisma.product.create({
      data: value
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
    const { error, value } = productIdSchema.validate(req.params);

    if (error) {
      res.status(400).json({
        mensagem: "ID inválido.",
        erros: error.details.map((detail) => detail.message)
      });
      return;
    }

    const product = await prisma.product.findUnique({
      where: { id: value.id }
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
    const idValidation = productIdSchema.validate(req.params);

    if (idValidation.error) {
      res.status(400).json({
        mensagem: "ID inválido.",
        erros: idValidation.error.details.map(
          (detail) => detail.message
        )
      });
      return;
    }

    const bodyValidation = updateProductSchema.validate(req.body, {
      abortEarly: false
    });

    if (bodyValidation.error) {
      res.status(400).json({
        mensagem: "Dados inválidos.",
        erros: bodyValidation.error.details.map(
          (detail) => detail.message
        )
      });
      return;
    }

    const id = idValidation.value.id;

    const existingProduct = await prisma.product.findUnique({
      where: { id }
    });

    if (!existingProduct) {
      res.status(404).json({
        mensagem: "Produto não encontrado."
      });
      return;
    }

    const product = await prisma.product.update({
      where: { id },
      data: bodyValidation.value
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
    const { error, value } = productIdSchema.validate(req.params);

    if (error) {
      res.status(400).json({
        mensagem: "ID inválido.",
        erros: error.details.map((detail) => detail.message)
      });
      return;
    }

    const existingProduct = await prisma.product.findUnique({
      where: { id: value.id }
    });

    if (!existingProduct) {
      res.status(404).json({
        mensagem: "Produto não encontrado."
      });
      return;
    }

    await prisma.product.delete({
      where: { id: value.id }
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
