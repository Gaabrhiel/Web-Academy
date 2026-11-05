
import { Router } from "express";
import bcrypt from "bcryptjs";
import { prisma } from "../../prisma";
import { isAuth } from "../../middlewares/isAuth";
import { isAdmin } from "../../middlewares/isAdmin";
import {
  createUserSchema,
  updateUserSchema,
  userIdSchema
} from "./user.validator";

const router = Router();

// Campos retornados pela API (sem senha)
const userSelect = {
  id: true,
  name: true,
  email: true,
  userTypeId: true,
  userType: {
    select: {
      id: true,
      name: true
    }
  },
  createdAt: true,
  updatedAt: true
} as const;

// CREATE - Cadastrar cliente
router.post("/", async (req, res) => {
  try {
    const { error, value } = createUserSchema.validate(req.body, {
      abortEarly: false
    });

    if (error) {
      res.status(400).json({
        mensagem: "Dados inválidos.",
        erros: error.details.map((detail) => detail.message)
      });
      return;
    }

    const { name, email, password, userTypeId } = value;

    // Cadastro público permite somente CLIENT
    const clientType = await prisma.userType.findFirst({
      where: { name: "CLIENT" }
    });

    if (!clientType) {
      res.status(500).json({
        mensagem: "Tipo CLIENT não configurado."
      });
      return;
    }

    if (userTypeId !== clientType.id) {
      res.status(403).json({
        mensagem: "Cadastro público permitido apenas para clientes."
      });
      return;
    }

    const existingUser = await prisma.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      res.status(409).json({
        mensagem: "Este e-mail já está cadastrado."
      });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        userTypeId: clientType.id
      },
      select: userSelect
    });

    res.status(201).json(user);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      mensagem: "Erro ao cadastrar usuário."
    });
  }
});

// LAB 03 - Proteger as demais rotas
// Somente administradores autenticados podem continuar
router.use(isAuth, isAdmin);

// INDEX - Listar usuários
router.get("/", async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      select: userSelect,
      orderBy: { id: "asc" }
    });

    res.status(200).json(users);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      mensagem: "Erro ao listar usuários."
    });
  }
});

// READ - Consultar usuário por ID
router.get("/:id", async (req, res) => {
  try {
    const { error, value } = userIdSchema.validate(req.params);

    if (error) {
      res.status(400).json({
        mensagem: "ID inválido."
      });
      return;
    }

    const user = await prisma.user.findUnique({
      where: { id: value.id },
      select: userSelect
    });

    if (!user) {
      res.status(404).json({
        mensagem: "Usuário não encontrado."
      });
      return;
    }

    res.status(200).json(user);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      mensagem: "Erro ao consultar usuário."
    });
  }
});

// UPDATE - Atualizar usuário
router.put("/:id", async (req, res) => {
  try {
    const idValidation = userIdSchema.validate(req.params);

    const bodyValidation = updateUserSchema.validate(req.body, {
      abortEarly: false
    });

    if (idValidation.error || bodyValidation.error) {
      res.status(400).json({
        mensagem: "Dados inválidos.",
        erros: [
          ...(idValidation.error?.details.map(d => d.message) ?? []),
          ...(bodyValidation.error?.details.map(d => d.message) ?? [])
        ]
      });
      return;
    }

    const id = idValidation.value.id;
    const data = { ...bodyValidation.value };

    const existingUser = await prisma.user.findUnique({
      where: { id }
    });

    if (!existingUser) {
      res.status(404).json({
        mensagem: "Usuário não encontrado."
      });
      return;
    }

    if (data.email) {
      const emailOwner = await prisma.user.findUnique({
        where: { email: data.email }
      });

      if (emailOwner && emailOwner.id !== id) {
        res.status(409).json({
          mensagem: "Este e-mail já está cadastrado."
        });
        return;
      }
    }

    if (data.userTypeId !== undefined) {
      const userType = await prisma.userType.findUnique({
        where: { id: data.userTypeId }
      });

      if (!userType) {
        res.status(400).json({
          mensagem: "Tipo de usuário inválido."
        });
        return;
      }
    }

    if (data.password) {
      data.password = await bcrypt.hash(data.password, 10);
    }

    const user = await prisma.user.update({
      where: { id },
      data,
      select: userSelect
    });

    res.status(200).json(user);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      mensagem: "Erro ao atualizar usuário."
    });
  }
});

// DELETE - Excluir usuário
router.delete("/:id", async (req, res) => {
  try {
    const { error, value } = userIdSchema.validate(req.params);

    if (error) {
      res.status(400).json({
        mensagem: "ID inválido."
      });
      return;
    }

    const existingUser = await prisma.user.findUnique({
      where: { id: value.id }
    });

    if (!existingUser) {
      res.status(404).json({
        mensagem: "Usuário não encontrado."
      });
      return;
    }

    await prisma.user.delete({
      where: { id: value.id }
    });

    res.status(200).json({
      mensagem: "Usuário excluído com sucesso."
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      mensagem: "Erro ao excluir usuário."
    });
  }
});

export default router;
