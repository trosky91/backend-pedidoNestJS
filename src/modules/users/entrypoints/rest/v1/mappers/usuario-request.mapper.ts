import type { ActualizarUsuarioCommand } from '../../../../application/commands/actualizar-usuario.command.js';
import type { EliminarUsuarioCommand } from '../../../../application/commands/eliminar-usuario.command.js';
import type { IniciarSesionCommand } from '../../../../application/commands/iniciar-sesion.command.js';
import type { RegistrarUsuarioCommand } from '../../../../application/commands/registrar-usuario.command.js';
import { BuscarUsuarioQuery } from '../../../../application/queries/buscar-usuario.query.js';
import { ListarUsuariosQuery } from '../../../../application/queries/listar-usuarios.query.js';
import type { ActualizarUsuarioRequestDto } from '../dtos/request/actualizar-usuario.request.dto.js';
import type { IniciarSesionRequestDto } from '../dtos/request/iniciar-sesion.request.dto.js';
import type { RegistrarUsuarioRequestDto } from '../dtos/request/registrar-usuario.request.dto.js';

export class UsuarioRequestMapper {
  static toRegistrarCommand(
    dto: RegistrarUsuarioRequestDto,
  ): RegistrarUsuarioCommand {
    return {
      nombre: dto.nombre,
      email: dto.email,
      password: dto.password,
    };
  }

  static toIniciarSesionCommand(
    dto: IniciarSesionRequestDto,
  ): IniciarSesionCommand {
    return {
      email: dto.email,
      password: dto.password,
    };
  }

  static toActualizarCommand(
    id: string,
    dto: ActualizarUsuarioRequestDto,
  ): ActualizarUsuarioCommand {
    return {
      id,
      nombre: dto.nombre,
      email: dto.email,
      rol: dto.rol,
      password: dto.password,
    };
  }

  static toEliminarCommand(id: string): EliminarUsuarioCommand {
    return { id };
  }

  static toBuscarQuery(id: string): BuscarUsuarioQuery {
    return new BuscarUsuarioQuery(id);
  }

  static toListarQuery(): ListarUsuariosQuery {
    return new ListarUsuariosQuery();
  }
}
