import { DomainException } from '../../../../common/errors/domain.exception.js';

export class UsuarioYaExisteException extends DomainException {
  constructor(message = 'El correo electrónico ya está registrado') {
    super(message, 'CONFLICT');
  }
}
