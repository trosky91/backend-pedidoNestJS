import { Inject, Injectable } from '@nestjs/common';

import { USUARIO_REPOSITORY } from '../../domain/ports/out/usuario.repository.port.js';
import type { UsuarioRepositoryPort } from '../../domain/ports/out/usuario.repository.port.js';
import type { EliminarUsuarioCommand } from '../commands/eliminar-usuario.command.js';
import type { EliminarUsuarioUseCase } from '../ports/in/eliminar-usuario.use-case.js';

@Injectable()
export class EliminarUsuarioService implements EliminarUsuarioUseCase {
  constructor(
    @Inject(USUARIO_REPOSITORY)
    private readonly repository: UsuarioRepositoryPort,
  ) {}

  async execute(command: EliminarUsuarioCommand): Promise<boolean> {
    return this.repository.eliminar(command.id);
  }
}
