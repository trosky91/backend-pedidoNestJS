import { describe, expect, it, vi } from 'vitest';

import { RolUsuario, Usuario } from '../../domain/entities/usuario.entity.js';
import { UsuarioInvalidoException } from '../../domain/exceptions/usuario-invalido.exception.js';
import { UsuarioYaExisteException } from '../../domain/exceptions/usuario-ya-existe.exception.js';
import type { PasswordHasherPort } from '../../domain/ports/out/password-hasher.port.js';
import type { UsuarioRepositoryPort } from '../../domain/ports/out/usuario.repository.port.js';
import { RegistrarUsuarioService } from './registrar-usuario.service.js';

const COMMAND = {
  nombre: 'Dairo Montiel',
  email: '  Dairo@Gmail.com ',
  password: 'ClaveSegura123',
};

const crearRepositorio = (existente: Usuario | null = null) => {
  const crear = vi.fn(async (usuario: Usuario) => usuario);
  const repositorio: UsuarioRepositoryPort = {
    crear,
    listar: vi.fn(async () => []),
    buscarPorId: vi.fn(async () => null),
    buscarPorEmail: vi.fn(async () => existente),
    actualizar: vi.fn(async (_id: string, usuario: Usuario) => usuario),
    eliminar: vi.fn(async () => true),
  };

  return { repositorio, crear };
};

const crearHasher = () => {
  const hash = vi.fn(async () => 'hash-generado');
  const hasher: PasswordHasherPort = {
    hash,
    compare: vi.fn(async () => true),
  };

  return { hasher, hash };
};

describe('RegistrarUsuarioService', () => {
  it('normaliza el correo, cifra la contraseña y persiste el usuario', async () => {
    const { repositorio, crear } = crearRepositorio();
    const { hasher, hash } = crearHasher();
    const servicio = new RegistrarUsuarioService(repositorio, hasher);

    const usuario = await servicio.execute(COMMAND);

    expect(usuario.email).toBe('dairo@gmail.com');
    expect(usuario.passwordHash).toBe('hash-generado');
    expect(hash).toHaveBeenCalledWith('ClaveSegura123');
    expect(crear).toHaveBeenCalledOnce();
  });

  it('rechaza un correo ya registrado sin volver a cifrar', async () => {
    const existente = new Usuario(
      '675f1b2c3d4e5f6a7b8c9d0e',
      'Dairo',
      'dairo@gmail.com',
      'hash',
      RolUsuario.USER,
    );
    const { repositorio, crear } = crearRepositorio(existente);
    const { hasher, hash } = crearHasher();
    const servicio = new RegistrarUsuarioService(repositorio, hasher);

    await expect(servicio.execute(COMMAND)).rejects.toBeInstanceOf(
      UsuarioYaExisteException,
    );
    expect(hash).not.toHaveBeenCalled();
    expect(crear).not.toHaveBeenCalled();
  });

  it('valida el formato del correo antes de persistir', async () => {
    const { repositorio, crear } = crearRepositorio();
    const { hasher, hash } = crearHasher();
    const servicio = new RegistrarUsuarioService(repositorio, hasher);

    await expect(
      servicio.execute({ ...COMMAND, email: 'correo-invalido' }),
    ).rejects.toBeInstanceOf(UsuarioInvalidoException);
    expect(hash).not.toHaveBeenCalled();
    expect(crear).not.toHaveBeenCalled();
  });
});
