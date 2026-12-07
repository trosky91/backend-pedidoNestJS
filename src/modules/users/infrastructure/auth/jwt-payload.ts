import type { RolUsuario } from '../../domain/constants/rol-usuario.js';

export interface JwtPayload {
  sub: string;
  email: string;
  rol: RolUsuario;
}

export interface UsuarioAutenticado {
  id: string;
  email: string;
  rol: RolUsuario;
}
