import type { RolUsuario } from '../../constants/rol-usuario.js';

export interface TokenPayload {
  sub: string;
  email: string;
  rol: RolUsuario;
}

export interface TokenGeneratorPort {
  generar(payload: TokenPayload): Promise<string>;
}

export const TOKEN_GENERATOR = 'TOKEN_GENERATOR';
