import { Inject, Injectable } from '@nestjs/common';

import { Usuario } from '../../domain/entities/usuario.entity.js';
import { USUARIO_REPOSITORY } from '../../domain/ports/out/usuario.repository.port.js';
import type { UsuarioRepositoryPort } from '../../domain/ports/out/usuario.repository.port.js';
import type { BuscarUsuarioQuery } from '../queries/buscar-usuario.query.js';
import type { BuscarUsuarioUseCase } from '../ports/in/buscar-usuario.use-case.js';

@Injectable()
export class BuscarUsuarioService implements BuscarUsuarioUseCase {
  constructor(
    @Inject(USUARIO_REPOSITORY)
    private readonly repository: UsuarioRepositoryPort,
  ) {}

  async execute(query: BuscarUsuarioQuery): Promise<Usuario | null> {
    return this.repository.buscarPorId(query.id);
  }
}
