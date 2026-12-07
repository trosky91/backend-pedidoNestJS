import { UsuarioInvalidoException } from '../exceptions/usuario-invalido.exception.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Objeto de valor del correo electrónico: garantiza que un `Email` solo
 * existe con un formato válido y siempre normalizado en minúsculas.
 */
export class Email {
  private constructor(public readonly valor: string) {}

  static crear(valor: string | null | undefined): Email {
    if (typeof valor !== 'string' || valor.trim().length === 0) {
      throw new UsuarioInvalidoException(
        'El correo electrónico es obligatorio',
      );
    }

    const normalizado = valor.trim().toLowerCase();

    if (!EMAIL_PATTERN.test(normalizado)) {
      throw new UsuarioInvalidoException('El correo electrónico no es válido');
    }

    return new Email(normalizado);
  }

  equals(otro: Email): boolean {
    return this.valor === otro.valor;
  }

  toString(): string {
    return this.valor;
  }
}
