import { Inject, Injectable } from '@nestjs/common';

import { Usuario } from '../../domain/entities/usuario.entity.js';
import type { PasswordHasherPort } from '../../domain/ports/out/password-hasher.port.js';
import { PASSWORD_HASHER } from '../../domain/ports/out/password-hasher.port.js';
import { USUARIO_REPOSITORY } from '../../domain/ports/out/usuario.repository.port.js';
import type { UsuarioRepositoryPort } from '../../domain/ports/out/usuario.repository.port.js';
import type { ActualizarUsuarioCommand } from '../commands/actualizar-usuario.command.js';
import { UsuarioApplicationMapper } from '../mappers/usuario-application.mapper.js';
import type { ActualizarUsuarioUseCase } from '../ports/in/actualizar-usuario.use-case.js';

@Injectable()
export class ActualizarUsuarioService implements ActualizarUsuarioUseCase {
  constructor(
    @Inject(USUARIO_REPOSITORY)
    private readonly repository: UsuarioRepositoryPort,
    @Inject(PASSWORD_HASHER)
    private readonly passwordHasher: PasswordHasherPort,
  ) {}

  async execute(command: ActualizarUsuarioCommand): Promise<Usuario | null> {
    const actual = await this.repository.buscarPorId(command.id);

    if (!actual) {
      return null;
    }

    const passwordHash = command.password
      ? await this.passwordHasher.hash(command.password)
      : undefined;

    const props = UsuarioApplicationMapper.toActualizarProps(
      {
        ...command,
        email: command.email?.toLowerCase().trim(),
      },
      passwordHash,
    );

    const actualizado = actual.actualizar(props);

    return this.repository.actualizar(command.id, actualizado);
  }
}
