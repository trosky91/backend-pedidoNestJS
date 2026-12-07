import type { Usuario } from '../../../domain/entities/usuario.entity.js';
import type { ActualizarUsuarioCommand } from '../../commands/actualizar-usuario.command.js';

export interface ActualizarUsuarioUseCase {
  execute(command: ActualizarUsuarioCommand): Promise<Usuario | null>;
}

export const ACTUALIZAR_USUARIO_USE_CASE = 'ACTUALIZAR_USUARIO_USE_CASE';
