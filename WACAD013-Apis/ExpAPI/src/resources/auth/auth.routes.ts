
import { Router } from "express";
import bcrypt from "bcryptjs";
import { prisma } from "../../prisma";

const router = Router();

// LOGIN - Autenticar usuário
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body ?? {};

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      res.status(400).json({
        mensagem: "Informe e-mail e senha."
      });
      return;
    }

    const user = await prisma.user.findUnique({
      where: { email }
    });

    if (!user) {
      res.status(401).json({
        mensagem: "E-mail ou senha inválidos."
      });
      return;
    }

    const validPassword = await bcrypt.compare(
      password,
      user.password
    );

    if (!validPassword) {
      res.status(401).json({
        mensagem: "E-mail ou senha inválidos."
      });
      return;
    }

    // Renovar a sessão após o login
    req.session.regenerate((error) => {
      if (error) {
        res.status(500).json({
          mensagem: "Erro ao iniciar sessão."
        });
        return;
      }

      req.session.userId = user.id;

      req.session.save((error) => {
        if (error) {
          res.status(500).json({
            mensagem: "Erro ao salvar sessão."
          });
          return;
        }

        res.status(200).json({
          mensagem: "Login realizado com sucesso.",
          usuario: {
            id: user.id,
            name: user.name,
            email: user.email,
            userTypeId: user.userTypeId
          }
        });
      });
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      mensagem: "Erro ao realizar login."
    });
  }
});

// LOGOUT - Encerrar sessão
router.post("/logout", (req, res) => {
  req.session.destroy((error) => {
    if (error) {
      res.status(500).json({
        mensagem: "Erro ao encerrar sessão."
      });
      return;
    }

    res.clearCookie("expapi.sid", { path: "/" });

    res.status(200).json({
      mensagem: "Logout realizado com sucesso."
    });
  });
});

export default router;
