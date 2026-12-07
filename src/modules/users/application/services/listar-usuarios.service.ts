import { Inject, Injectable } from '@nestjs/common';

import { Usuario } from '../../domain/entities/usuario.entity.js';
import { USUARIO_REPOSITORY } from '../../domain/ports/out/usuario.repository.port.js';
import type { UsuarioRepositoryPort } from '../../domain/ports/out/usuario.repository.port.js';
import type { ListarUsuariosUseCase } from '../ports/in/listar-usuarios.use-case.js';

@Injectable()
export class ListarUsuariosService implements ListarUsuariosUseCase {
  constructor(
    @Inject(USUARIO_REPOSITORY)
    private readonly repository: UsuarioRepositoryPort,
  ) {}

  async execute(): Promise<Usuario[]> {
    return this.repository.listar();
  }
}
