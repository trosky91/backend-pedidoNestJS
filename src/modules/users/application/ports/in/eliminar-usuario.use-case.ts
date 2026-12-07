import type { EliminarUsuarioCommand } from '../../commands/eliminar-usuario.command.js';

export interface EliminarUsuarioUseCase {
  execute(command: EliminarUsuarioCommand): Promise<boolean>;
}

export const ELIMINAR_USUARIO_USE_CASE = 'ELIMINAR_USUARIO_USE_CASE';
