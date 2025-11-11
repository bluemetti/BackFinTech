import axios from 'axios';
import jwt, { JwtPayload } from 'jsonwebtoken';
import config from '../config';
import { AppError } from '../middleware/errorHandler';
import { AuthenticatedUser, UserRole } from '../types';

interface RemoteVerificationResponse {
  id?: string;
  sub?: string;
  name?: string;
  email?: string;
  role?: UserRole;
  permissions?: string[];
  provider?: string;
  jti?: string;
}

type TokenPayload = JwtPayload & RemoteVerificationResponse;

export class AuthService {
  static async verifyToken(token: string): Promise<AuthenticatedUser> {
    if (config.useMockServices) {
      return this.fromMockToken(token);
    }

    if (config.authServiceUrl) {
      return this.verifyWithAuthService(token);
    }

    if (!config.jwtSecret) {
      throw new AppError('JWT_SECRET nao configurado. Defina a variavel ou habilite USE_MOCK_SERVICES.', 500);
    }

    return this.verifyWithLocalSecret(token);
  }

  private static async verifyWithAuthService(token: string): Promise<AuthenticatedUser> {
    try {
      const endpoint = `${config.authServiceUrl!.replace(/\/$/, '')}/auth/verify`;
      const { data } = await axios.post<RemoteVerificationResponse>(
        endpoint,
        { token },
        { timeout: 8000 }
      );

      return this.normalizePayload(data, 'cadastro-service');
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const status = error.response?.status ?? 500;
        const message = error.response?.data?.error || error.message || 'Falha na verificacao com servico de cadastro';
        throw new AppError(message, status);
      }

      throw new AppError('Falha inesperada ao verificar token com servico de cadastro', 500);
    }
  }

  private static verifyWithLocalSecret(token: string): AuthenticatedUser {
    try {
      const payload = jwt.verify(token, config.jwtSecret!) as TokenPayload;
      return this.normalizePayload(payload, 'jwt');
    } catch (error) {
      throw new AppError('Token invalido ou expirado', 401);
    }
  }

  private static fromMockToken(token: string): AuthenticatedUser {
    if (token.startsWith('mock-admin')) {
      return {
        id: 'admin-mock',
        name: 'Admin Mock',
        email: 'admin@mock.local',
        role: 'admin',
        permissions: ['financing:read', 'financing:write'],
        provider: 'mock',
        tokenId: token
      };
    }

    if (token.startsWith('mock-client')) {
      return {
        id: 'client-mock',
        name: 'Client Mock',
        email: 'client@mock.local',
        role: 'client',
        permissions: ['financing:read-self'],
        provider: 'mock',
        tokenId: token
      };
    }

    throw new AppError('Token mock invalido. Use mock-admin-token ou mock-client-token.', 401);
  }

  private static normalizePayload(payload: TokenPayload, provider: string): AuthenticatedUser {
    const id = payload.sub || payload.id;
    if (!id) {
      throw new AppError('Token sem identificador de usuario (sub).', 401);
    }

    const role: UserRole = payload.role || 'client';

    return {
      id,
      name: payload.name || 'Usuario',
      email: payload.email,
      role,
      permissions: Array.isArray(payload.permissions) ? payload.permissions : [],
      provider,
      tokenId: payload.jti
    };
  }
}
