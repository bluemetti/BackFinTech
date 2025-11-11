import { NextFunction, Request, Response } from 'express';
import { AuthService } from '../services/auth.service';
import { AppError } from './errorHandler';
import { AuthenticatedUser, UserRole } from '../types';

/**
 * Middleware de autenticação via JWT/Serviço de Cadastro
 */
export const authenticate = async (
  req: Request,
  _res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith('Bearer ')) {
      throw new AppError('Cabeçalho Authorization ausente ou inválido', 401);
    }

    const token = authHeader.split(' ')[1];
    const user = await AuthService.verifyToken(token);
    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
};

/**
 * Middleware para validar perfis autorizados a acessar a rota
 */
export const authorizeRoles = (...allowedRoles: UserRole[]) => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      throw new AppError('Usuário não autenticado', 401);
    }

    if (allowedRoles.length > 0 && !allowedRoles.includes(req.user.role)) {
      throw new AppError('Usuário não possui permissão para acessar este recurso', 403);
    }

    next();
  };
};

/**
 * Helper para determinar se devemos filtrar dados por usuário
 */
export const buildOwnerFilter = (user?: AuthenticatedUser): string | undefined => {
  if (user?.role === 'client') {
    return user.id;
  }
  return undefined;
};
