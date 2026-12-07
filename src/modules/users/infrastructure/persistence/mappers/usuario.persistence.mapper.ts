import { Usuario } from '../../../domain/entities/usuario.entity.js';
import type {
  UsuarioPersistenceDto,
  UsuarioPersistenceResponseDto,
} from '../dtos/usuario.persistence.dto.js';

export class UsuarioPersistenceMapper {
  static toDomain(documento: UsuarioPersistenceResponseDto): Usuario {
    return new Usuario(
      documento._id.toString(),
      documento.nombre,
      documento.email,
      documento.password ?? null,
      documento.rol,
    );
  }

  /**
   * No escribe la contraseña si la entidad no la trae (por ejemplo, en una
   * actualización donde el administrador no cambió la clave).
   */
  static toPersistence(usuario: Usuario): UsuarioPersistenceDto {
    const documento: UsuarioPersistenceDto = {
      nombre: usuario.nombre,
      email: usuario.email,
      rol: usuario.rol,
    };

    if (usuario.passwordHash !== null) {
      documento.password = usuario.passwordHash;
    }

    return documento;
  }
}
