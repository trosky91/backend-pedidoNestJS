import { describe, expect, it } from 'vitest';

import { UsuarioInvalidoException } from '../exceptions/usuario-invalido.exception.js';
import { Email } from './email.vo.js';

describe('Email', () => {
  it('normaliza el correo a minúsculas y sin espacios', () => {
    const email = Email.crear('  Dairo@Gmail.COM ');

    expect(email.valor).toBe('dairo@gmail.com');
    expect(email.toString()).toBe('dairo@gmail.com');
  });

  it('compara dos correos normalizados', () => {
    expect(
      Email.crear('Dairo@Gmail.com').equals(Email.crear('dairo@gmail.com')),
    ).toBe(true);
  });

  it('rechaza un correo vacío', () => {
    expect(() => Email.crear('   ')).toThrow(UsuarioInvalidoException);
  });

  it('rechaza un correo con formato inválido', () => {
    expect(() => Email.crear('correo-invalido')).toThrow(
      UsuarioInvalidoException,
    );
  });
});
