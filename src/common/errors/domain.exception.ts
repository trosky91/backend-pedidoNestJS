export type DomainErrorCode =
  'VALIDATION' | 'UNAUTHORIZED' | 'CONFLICT' | 'NOT_FOUND';

/**
 * Error de regla de negocio. Vive en el dominio y no conoce HTTP:
 * el filtro de la capa de entrada se encarga de traducirlo a una respuesta.
 */
export class DomainException extends Error {
  constructor(
    message: string,
    public readonly code: DomainErrorCode = 'VALIDATION',
  ) {
    super(message);
    this.name = new.target.name;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
