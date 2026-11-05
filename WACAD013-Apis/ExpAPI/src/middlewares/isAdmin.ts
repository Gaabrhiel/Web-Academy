
import { Request, Response, NextFunction } from "express";
import { prisma } from "../prisma";

// LAB 03 - Verificar permissão de administrador
export async function isAdmin(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    // Verificar se o usuário está autenticado
    if (!req.session.userId) {
      res.status(401).json({
        mensagem: "Acesso negado. Faça login para continuar."
      });
      return;
    }

    // Consultar o usuário e seu tipo no banco de dados
    const user = await prisma.user.findUnique({
      where: { id: req.session.userId },
      include: { userType: true }
    });

    // Verificar se o usuário existe e é administrador
    if (!user || user.userType.name !== "ADMIN") {
      res.status(403).json({
        mensagem: "Acesso negado. Apenas administradores."
      });
      return;
    }

    // Permitir acesso
    next();
  } catch (error) {
    console.error(error);

    res.status(500).json({
      mensagem: "Erro ao verificar permissões."
    });
  }
}
