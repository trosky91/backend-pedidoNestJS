import { Inject, Injectable } from '@nestjs/common';

import type { PasswordHasherPort } from '../../domain/ports/out/password-hasher.port.js';
import { PASSWORD_HASHER } from '../../domain/ports/out/password-hasher.port.js';
import type { TokenGeneratorPort } from '../../domain/ports/out/token-generator.port.js';
import { TOKEN_GENERATOR } from '../../domain/ports/out/token-generator.port.js';
import { USUARIO_REPOSITORY } from '../../domain/ports/out/usuario.repository.port.js';
import type { UsuarioRepositoryPort } from '../../domain/ports/out/usuario.repository.port.js';
import { CredencialesInvalidasException } from '../../domain/exceptions/credenciales-invalidas.exception.js';
import type { IniciarSesionCommand } from '../commands/iniciar-sesion.command.js';
import type {
  IniciarSesionUseCase,
  SesionIniciada,
} from '../ports/in/iniciar-sesion.use-case.js';

@Injectable()
export class IniciarSesionService implements IniciarSesionUseCase {
  constructor(
    @Inject(USUARIO_REPOSITORY)
    private readonly repository: UsuarioRepositoryPort,
    @Inject(PASSWORD_HASHER)
    private readonly passwordHasher: PasswordHasherPort,
    @Inject(TOKEN_GENERATOR)
    private readonly tokenGenerator: TokenGeneratorPort,
  ) {}

  async execute(command: IniciarSesionCommand): Promise<SesionIniciada> {
    const email = command.email.toLowerCase().trim();
    const usuario = await this.repository.buscarPorEmail(email, true);

    if (!usuario?.passwordHash) {
      throw new CredencialesInvalidasException();
    }

    const passwordValida = await this.passwordHasher.compare(
      command.password,
      usuario.passwordHash,
    );

    if (!passwordValida) {
      throw new CredencialesInvalidasException();
    }

    if (!usuario.id) {
      throw new CredencialesInvalidasException();
    }

    const accessToken = await this.tokenGenerator.generar({
      sub: usuario.id,
      email: usuario.email,
      rol: usuario.rol,
    });

    return { accessToken, usuario };
  }
}
