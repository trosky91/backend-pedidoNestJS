import type { RolUsuario } from '../../../domain/constants/rol-usuario.js';

export interface UsuarioPersistenceDto {
  nombre: string;
  email: string;
  password?: string;
  rol: RolUsuario;
}

export interface UsuarioPersistenceResponseDto {
  _id: { toString(): string };
  nombre: string;
  email: string;
  password?: string;
  rol: RolUsuario;
}
