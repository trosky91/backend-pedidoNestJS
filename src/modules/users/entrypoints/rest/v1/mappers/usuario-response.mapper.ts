import type { Usuario } from '../../../../domain/entities/usuario.entity.js';
import { LoginResponseDto } from '../dtos/response/login.response.dto.js';
import { UsuarioResponseDto } from '../dtos/response/usuario.response.dto.js';

export class UsuarioResponseMapper {
  static toResponse(usuario: Usuario): UsuarioResponseDto {
    if (!usuario.id) {
      throw new Error('El usuario no tiene identificador');
    }

    const dto = new UsuarioResponseDto();

    dto.id = usuario.id;
    dto.nombre = usuario.nombre;
    dto.email = usuario.email;
    dto.rol = usuario.rol;

    return dto;
  }

  static toResponseList(usuarios: Usuario[]): UsuarioResponseDto[] {
    return usuarios.map((usuario) => UsuarioResponseMapper.toResponse(usuario));
  }

  static toLoginResponse(
    accessToken: string,
    usuario: Usuario,
  ): LoginResponseDto {
    const dto = new LoginResponseDto();

    dto.access_token = accessToken;
    dto.usuario = UsuarioResponseMapper.toResponse(usuario);

    return dto;
  }
}
