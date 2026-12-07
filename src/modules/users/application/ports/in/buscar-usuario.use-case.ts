import type { Usuario } from '../../../domain/entities/usuario.entity.js';
import type { BuscarUsuarioQuery } from '../../queries/buscar-usuario.query.js';

export interface BuscarUsuarioUseCase {
  execute(query: BuscarUsuarioQuery): Promise<Usuario | null>;
}

export const BUSCAR_USUARIO_USE_CASE = 'BUSCAR_USUARIO_USE_CASE';
