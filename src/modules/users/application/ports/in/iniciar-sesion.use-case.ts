import type { Usuario } from '../../../domain/entities/usuario.entity.js';
import type { IniciarSesionCommand } from '../../commands/iniciar-sesion.command.js';

export interface SesionIniciada {
  accessToken: string;
  usuario: Usuario;
}

export interface IniciarSesionUseCase {
  execute(command: IniciarSesionCommand): Promise<SesionIniciada>;
}

export const INICIAR_SESION_USE_CASE = 'INICIAR_SESION_USE_CASE';
