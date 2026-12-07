import { DomainException } from '../../../../common/errors/domain.exception.js';

export class CredencialesInvalidasException extends DomainException {
  constructor(message = 'Credenciales incorrectas') {
    super(message, 'UNAUTHORIZED');
  }
}
