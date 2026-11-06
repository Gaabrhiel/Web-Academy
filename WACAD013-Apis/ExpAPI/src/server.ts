
import express, { Request, Response, NextFunction } from "express";
import cookieParser from "cookie-parser";
import session from "express-session";
import swaggerUi from "swagger-ui-express";

import { prisma } from "./prisma";
import { messages, Language } from "./locales/messages";

import userRoutes from "./resources/user/user.routes";
import authRoutes from "./resources/auth/auth.routes";
import cartRoutes from "./resources/cart/cart.routes";

import { isAuth } from "./middlewares/isAuth";
import { isAdmin } from "./middlewares/isAdmin";

// LAB 05 - Configuração do Swagger
import { swaggerSpec } from "./docs/swagger";

import {
  createProductSchema,
  updateProductSchema,
  productIdSchema
} from "./validators/product.validator";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cookieParser());

// LAB 03 - Configuração das sessões de usuários
const sessionSecret = process.env.SESSION_SECRET;

if (!sessionSecret || sessionSecret.length < 32) {
  throw new Error(
    "Configure SESSION_SECRET com pelo menos 32 caracteres."
  );
}

app.use(
  session({
    name: "expapi.sid",
    secret: sessionSecret,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      secure: false, // Desenvolvimento local com HTTP
      maxAge: 1000 * 60 * 60
    }
  })
);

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

// LAB 01 - Alterar idioma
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

// LAB 03 - Rotas de autenticação
app.use("/auth", authRoutes);

// LAB 03 - Testar usuário autenticado
app.get("/auth/test", isAuth, (req: Request, res: Response) => {
  res.status(200).json({
    mensagem: "Acesso permitido. Usuário autenticado.",
    userId: req.session.userId
  });
});

// LAB 03 - Testar acesso de administrador
app.get(
  "/auth/admin",
  isAuth,
  isAdmin,
  (req: Request, res: Response) => {
    res.status(200).json({
      mensagem: "Acesso permitido. Administrador autenticado.",
      userId: req.session.userId
    });
  }
);

// LAB 02 - Rotas de usuários
app.use("/users", userRoutes);

// LAB 04 - Rotas do carrinho de compras
app.use("/cart", cartRoutes);

// LAB 05 - Documentação da API com Swagger
app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
);

// LAB 01 - Listar todos os produtos (público)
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

// LAB 01 - Cadastrar produto (somente ADMIN)
app.post(
  "/products",
  isAuth,
  isAdmin,
  async (req: Request, res: Response) => {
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
  }
);

// LAB 01 - Consultar produto pelo ID (público)
app.get("/products/:id", async (req: Request, res: Response) => {
  const t = messages[getLanguage(req)];

  try {
    const { error, value } = productIdSchema.validate(req.params);

    if (error) {
      res.status(400).json({
        mensagem: t.invalidId,
        erros: error.details.map((detail) => detail.message
        )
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

// LAB 01 - Atualizar produto (somente ADMIN)
app.put(
  "/products/:id",
  isAuth,
  isAdmin,
  async (req: Request, res: Response) => {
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
  }
);

// LAB 01 - Excluir produto (somente ADMIN)
app.delete(
  "/products/:id",
  isAuth,
  isAdmin,
  async (req: Request, res: Response) => {
    const t = messages[getLanguage(req)];

    try {
      const { error, value } = productIdSchema.validate(req.params);

      if (error) {
        res.status(400).json({
          mensagem: t.invalidId,
          erros: error.details.map(
            (detail) => detail.message
          )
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
  }
);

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
