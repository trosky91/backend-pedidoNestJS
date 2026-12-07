import type { RolUsuario } from '../../domain/constants/rol-usuario.js';

export interface ActualizarUsuarioCommand {
  id: string;
  nombre?: string;
  email?: string;
  rol?: RolUsuario;
  password?: string;
}
