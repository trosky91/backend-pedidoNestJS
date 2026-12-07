import type { Usuario } from '../../../domain/entities/usuario.entity.js';
import type { RegistrarUsuarioCommand } from '../../commands/registrar-usuario.command.js';

export interface RegistrarUsuarioUseCase {
  execute(command: RegistrarUsuarioCommand): Promise<Usuario>;
}

export const REGISTRAR_USUARIO_USE_CASE = 'REGISTRAR_USUARIO_USE_CASE';
