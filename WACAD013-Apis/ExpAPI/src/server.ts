
import express, { Request, Response, NextFunction } from "express";
import cookieParser from "cookie-parser";
import { prisma } from "./prisma";
import { messages, Language } from "./locales/messages";
import userRoutes from "./resources/user/user.routes";
import {
  createProductSchema,
  updateProductSchema,
  productIdSchema
} from "./validators/product.validator";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cookieParser());

// Definir idioma padrão usando cookies
app.use((req: Request, res: Response, next: NextFunction) => {
  const lang = req.cookies?.lang;

  if (lang !== "pt-BR" && lang !== "en-US") {
    res.cookie("lang", "pt-BR", {
      httpOnly: true,
      sameSite: "lax",
      path: "/"
    });
  }

  next();
});

// Identificar idioma da requisição
function getLanguage(req: Request): Language {
  const lang = req.cookies?.lang;

  return lang === "en-US" ? "en-US" : "pt-BR";
}

// LANGUAGE - Alterar idioma
app.get("/language/change", (req: Request, res: Response) => {
  const lang = req.query.lang;

  if (lang !== "pt-BR" && lang !== "en-US") {
    res.status(400).json({
      mensagem: "Idioma inválido. Use pt-BR ou en-US."
    });
    return;
  }

  res.cookie("lang", lang, {
    httpOnly: true,
    sameSite: "lax",
    path: "/"
  });

  res.status(200).json({
    mensagem:
      lang === "pt-BR"
        ? "Idioma alterado para português."
        : "Language changed to English.",
    idioma: lang
  });
});

// USER - Rotas de usuários (Lab 02)
app.use("/users", userRoutes);

// INDEX - Listar todos os produtos
app.get("/products", async (req: Request, res: Response) => {
  const t = messages[getLanguage(req)];

  try {
    const products = await prisma.product.findMany();

    res.status(200).json(products);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      mensagem: t.listError
    });
  }
});

// CREATE - Cadastrar um produto
app.post("/products", async (req: Request, res: Response) => {
  const t = messages[getLanguage(req)];

  try {
    const { error, value } = createProductSchema.validate(req.body, {
      abortEarly: false
    });

    if (error) {
      res.status(400).json({
        mensagem: t.invalidData,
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
      mensagem: t.createError
    });
  }
});

// READ - Consultar produto pelo ID
app.get("/products/:id", async (req: Request, res: Response) => {
  const t = messages[getLanguage(req)];

  try {
    const { error, value } = productIdSchema.validate(req.params);

    if (error) {
      res.status(400).json({
        mensagem: t.invalidId,
        erros: error.details.map((detail) => detail.message)
      });
      return;
    }

    const product = await prisma.product.findUnique({
      where: { id: value.id }
    });

    if (!product) {
      res.status(404).json({
        mensagem: t.productNotFound
      });
      return;
    }

    res.status(200).json(product);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      mensagem: t.readError
    });
  }
});

// UPDATE - Atualizar produto
app.put("/products/:id", async (req: Request, res: Response) => {
  const t = messages[getLanguage(req)];

  try {
    const idValidation = productIdSchema.validate(req.params);

    if (idValidation.error) {
      res.status(400).json({
        mensagem: t.invalidId,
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
        mensagem: t.invalidData,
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
        mensagem: t.productNotFound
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
      mensagem: t.updateError
    });
  }
});

// DELETE - Excluir produto
app.delete("/products/:id", async (req: Request, res: Response) => {
  const t = messages[getLanguage(req)];

  try {
    const { error, value } = productIdSchema.validate(req.params);

    if (error) {
      res.status(400).json({
        mensagem: t.invalidId,
        erros: error.details.map((detail) => detail.message)
      });
      return;
    }

    const existingProduct = await prisma.product.findUnique({
      where: { id: value.id }
    });

    if (!existingProduct) {
      res.status(404).json({
        mensagem: t.productNotFound
      });
      return;
    }

    await prisma.product.delete({
      where: { id: value.id }
    });

    res.status(200).json({
      mensagem: t.deleteSuccess
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      mensagem: t.deleteError
    });
  }
});

// Rota inicial
app.get("/", (req: Request, res: Response) => {
  const t = messages[getLanguage(req)];

  res.status(200).json({
    mensagem: t.apiRunning
  });
});

// Inicializar servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
