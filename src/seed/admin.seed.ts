import { NestFactory } from '@nestjs/core';

import { AppModule } from '../app.module.js';
import {
  RolUsuario,
  Usuario,
} from '../modules/users/domain/entities/usuario.entity.js';
import { PASSWORD_HASHER } from '../modules/users/domain/ports/out/password-hasher.port.js';
import type { PasswordHasherPort } from '../modules/users/domain/ports/out/password-hasher.port.js';
import { USUARIO_REPOSITORY } from '../modules/users/domain/ports/out/usuario.repository.port.js';
import type { UsuarioRepositoryPort } from '../modules/users/domain/ports/out/usuario.repository.port.js';

const LONGITUD_MINIMA_PASSWORD = 8;

function variableRequerida(nombre: string): string {
  const valor = process.env[nombre]?.trim();

  if (!valor) {
    throw new Error(
      `Falta la variable de entorno ${nombre}. ` +
        'Defínela en .env o en el entorno antes de ejecutar el seed.',
    );
  }

  return valor;
}

async function crearAdministrador(): Promise<void> {
  const nombre = process.env.ADMIN_NOMBRE?.trim() || 'Administrador';
  const email = variableRequerida('ADMIN_EMAIL');
  const password = variableRequerida('ADMIN_PASSWORD');

  if (password.length < LONGITUD_MINIMA_PASSWORD) {
    throw new Error(
      `ADMIN_PASSWORD debe tener al menos ${LONGITUD_MINIMA_PASSWORD} caracteres`,
    );
  }

  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: ['error', 'warn'],
  });

  try {
    const passwordHasher = app.get<PasswordHasherPort>(PASSWORD_HASHER);
    const repositorio = app.get<UsuarioRepositoryPort>(USUARIO_REPOSITORY);
    const passwordHash = await passwordHasher.hash(password);
    const existente = await repositorio.buscarPorEmail(email);

    if (existente?.id) {
      const actualizado = existente.actualizar({
        nombre,
        email,
        passwordHash,
        rol: RolUsuario.ADMIN,
      });

      await repositorio.actualizar(existente.id, actualizado);
      console.log(`Administrador actualizado: ${email}`);

      return;
    }

    const administrador = Usuario.crear({
      nombre,
      email,
      passwordHash,
      rol: RolUsuario.ADMIN,
    });

    await repositorio.crear(administrador);
    console.log(`Administrador creado: ${email}`);
  } finally {
    await app.close();
  }
}

void crearAdministrador().catch((error: unknown) => {
  const mensaje = error instanceof Error ? error.message : String(error);

  console.error(`No se pudo preparar el administrador: ${mensaje}`);
  process.exitCode = 1;
});
