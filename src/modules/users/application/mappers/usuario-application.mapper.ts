import type {
  ActualizarUsuarioProps,
  CrearUsuarioProps,
} from '../../domain/entities/usuario.entity.js';
import type { ActualizarUsuarioCommand } from '../commands/actualizar-usuario.command.js';
import type { RegistrarUsuarioCommand } from '../commands/registrar-usuario.command.js';

export class UsuarioApplicationMapper {
  static toCrearProps(
    command: RegistrarUsuarioCommand,
    passwordHash: string,
  ): CrearUsuarioProps {
    return {
      nombre: command.nombre,
      email: command.email,
      passwordHash,
    };
  }

  static toActualizarProps(
    command: ActualizarUsuarioCommand,
    passwordHash?: string,
  ): ActualizarUsuarioProps {
    return {
      nombre: command.nombre,
      email: command.email,
      rol: command.rol,
      passwordHash,
    };
  }
}
