import type { Usuario } from '../../entities/usuario.entity.js';

export interface UsuarioRepositoryPort {
  crear(usuario: Usuario): Promise<Usuario>;

  listar(): Promise<Usuario[]>;

  buscarPorId(id: string): Promise<Usuario | null>;

  buscarPorEmail(
    email: string,
    incluirPassword?: boolean,
  ): Promise<Usuario | null>;

  actualizar(id: string, usuario: Usuario): Promise<Usuario | null>;

  eliminar(id: string): Promise<boolean>;
}

export const USUARIO_REPOSITORY = 'USUARIO_REPOSITORY';
