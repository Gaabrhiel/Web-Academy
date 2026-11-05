
import { Request, Response, NextFunction } from "express";

// LAB 03 - Middleware de autenticação
export function isAuth(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  // Verifica se existe um usuário na sessão
  if (!req.session.userId) {
    res.status(401).json({
      mensagem: "Acesso negado. Faça login para continuar."
    });
    return;
  }

  // Usuário autenticado: permite continuar
  next();
}
