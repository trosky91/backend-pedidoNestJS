import type { Usuario } from '../../../domain/entities/usuario.entity.js';
import type { ListarUsuariosQuery } from '../../queries/listar-usuarios.query.js';

export interface ListarUsuariosUseCase {
  execute(query: ListarUsuariosQuery): Promise<Usuario[]>;
}

export const LISTAR_USUARIOS_USE_CASE = 'LISTAR_USUARIOS_USE_CASE';
