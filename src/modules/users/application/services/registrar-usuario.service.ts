import { Inject, Injectable } from '@nestjs/common';

import { Usuario } from '../../domain/entities/usuario.entity.js';
import type { PasswordHasherPort } from '../../domain/ports/out/password-hasher.port.js';
import { PASSWORD_HASHER } from '../../domain/ports/out/password-hasher.port.js';
import { USUARIO_REPOSITORY } from '../../domain/ports/out/usuario.repository.port.js';
import type { UsuarioRepositoryPort } from '../../domain/ports/out/usuario.repository.port.js';
import { UsuarioYaExisteException } from '../../domain/exceptions/usuario-ya-existe.exception.js';
import { Email } from '../../domain/value-objects/email.vo.js';
import type { RegistrarUsuarioCommand } from '../commands/registrar-usuario.command.js';
import { UsuarioApplicationMapper } from '../mappers/usuario-application.mapper.js';
import type { RegistrarUsuarioUseCase } from '../ports/in/registrar-usuario.use-case.js';

@Injectable()
export class RegistrarUsuarioService implements RegistrarUsuarioUseCase {
  constructor(
    @Inject(USUARIO_REPOSITORY)
    private readonly repository: UsuarioRepositoryPort,
    @Inject(PASSWORD_HASHER)
    private readonly passwordHasher: PasswordHasherPort,
  ) {}

  async execute(command: RegistrarUsuarioCommand): Promise<Usuario> {
    const email = Email.crear(command.email).valor;
    const existente = await this.repository.buscarPorEmail(email);

    if (existente) {
      throw new UsuarioYaExisteException();
    }

    const passwordHash = await this.passwordHasher.hash(command.password);
    const usuario = Usuario.crear(
      UsuarioApplicationMapper.toCrearProps(
        { ...command, email },
        passwordHash,
      ),
    );

    return this.repository.crear(usuario);
  }
}
