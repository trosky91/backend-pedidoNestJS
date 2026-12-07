import { INestApplication } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { configureApp } from '../../../../../../app.setup.js';
import {
  RolUsuario,
  Usuario,
} from '../../../../domain/entities/usuario.entity.js';
import { UsuarioYaExisteException } from '../../../../domain/exceptions/usuario-ya-existe.exception.js';
import { CredencialesInvalidasException } from '../../../../domain/exceptions/credenciales-invalidas.exception.js';
import { ACTUALIZAR_USUARIO_USE_CASE } from '../../../../application/ports/in/actualizar-usuario.use-case.js';
import { BUSCAR_USUARIO_USE_CASE } from '../../../../application/ports/in/buscar-usuario.use-case.js';
import { ELIMINAR_USUARIO_USE_CASE } from '../../../../application/ports/in/eliminar-usuario.use-case.js';
import { INICIAR_SESION_USE_CASE } from '../../../../application/ports/in/iniciar-sesion.use-case.js';
import { LISTAR_USUARIOS_USE_CASE } from '../../../../application/ports/in/listar-usuarios.use-case.js';
import { REGISTRAR_USUARIO_USE_CASE } from '../../../../application/ports/in/registrar-usuario.use-case.js';
import { JwtAuthGuard } from '../../../../infrastructure/auth/jwt-auth.guard.js';
import { RolesGuard } from '../../../../infrastructure/auth/roles.guard.js';
import { UsuariosController } from './usuarios.controller.js';

const USUARIO_ID = '675f1b2c3d4e5f6a7b8c9d0e';

const crearUsuario = (): Usuario =>
  new Usuario(
    USUARIO_ID,
    'Dairo Montiel',
    'dairo@gmail.com',
    'hash-secreto',
    RolUsuario.USER,
  );

describe('UsuariosController (v1)', () => {
  let app: INestApplication<App>;
  let registrar: { execute: ReturnType<typeof vi.fn> };
  let iniciarSesion: { execute: ReturnType<typeof vi.fn> };
  let listar: { execute: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    registrar = { execute: vi.fn(async () => crearUsuario()) };
    iniciarSesion = {
      execute: vi.fn(async () => ({
        accessToken: 'token-de-prueba',
        usuario: crearUsuario(),
      })),
    };
    listar = { execute: vi.fn(async () => [crearUsuario()]) };

    const moduleFixture: TestingModule = await Test.createTestingModule({
      controllers: [UsuariosController],
      providers: [
        { provide: REGISTRAR_USUARIO_USE_CASE, useValue: registrar },
        { provide: INICIAR_SESION_USE_CASE, useValue: iniciarSesion },
        { provide: LISTAR_USUARIOS_USE_CASE, useValue: listar },
        {
          provide: BUSCAR_USUARIO_USE_CASE,
          useValue: { execute: vi.fn(async () => crearUsuario()) },
        },
        {
          provide: ACTUALIZAR_USUARIO_USE_CASE,
          useValue: { execute: vi.fn(async () => crearUsuario()) },
        },
        {
          provide: ELIMINAR_USUARIO_USE_CASE,
          useValue: { execute: vi.fn(async () => true) },
        },
      ],
    })
      .overrideGuard(JwtAuthGuard)
      .useValue({ canActivate: () => true })
      .overrideGuard(RolesGuard)
      .useValue({ canActivate: () => true })
      .compile();

    app = moduleFixture.createNestApplication();
    configureApp(app);
    await app.init();
  });

  it('registra un usuario sin exponer la contraseña', async () => {
    const respuesta = await request(app.getHttpServer())
      .post('/api/v1/usuarios/registro')
      .send({
        nombre: 'Dairo Montiel',
        email: 'dairo@gmail.com',
        password: 'ClaveSegura123',
      })
      .expect(201);

    expect(respuesta.body).toEqual({
      id: USUARIO_ID,
      nombre: 'Dairo Montiel',
      email: 'dairo@gmail.com',
      rol: RolUsuario.USER,
    });
    expect(respuesta.body).not.toHaveProperty('password');
    expect(respuesta.body).not.toHaveProperty('passwordHash');
  });

  it('rechaza el registro con contraseña corta', async () => {
    await request(app.getHttpServer())
      .post('/api/v1/usuarios/registro')
      .send({
        nombre: 'Dairo Montiel',
        email: 'dairo@gmail.com',
        password: 'corta',
      })
      .expect(400);
  });

  it('devuelve 409 cuando el correo ya existe', async () => {
    registrar.execute = vi.fn(async () => {
      throw new UsuarioYaExisteException();
    });

    const respuesta = await request(app.getHttpServer())
      .post('/api/v1/usuarios/registro')
      .send({
        nombre: 'Dairo Montiel',
        email: 'dairo@gmail.com',
        password: 'ClaveSegura123',
      })
      .expect(409);

    expect(respuesta.body.message).toBe(
      'El correo electrónico ya está registrado',
    );
    expect(respuesta.body.error).toBe('Conflict');
  });

  it('inicia sesión y devuelve el token con el usuario', async () => {
    const respuesta = await request(app.getHttpServer())
      .post('/api/v1/usuarios/login')
      .send({ email: 'dairo@gmail.com', password: 'ClaveSegura123' })
      .expect(200);

    expect(respuesta.body.access_token).toBe('token-de-prueba');
    expect(respuesta.body.usuario.id).toBe(USUARIO_ID);
    expect(respuesta.body.usuario).not.toHaveProperty('passwordHash');
  });

  it('rechaza credenciales inválidas con 401', async () => {
    iniciarSesion.execute = vi.fn(async () => {
      throw new CredencialesInvalidasException();
    });

    const respuesta = await request(app.getHttpServer())
      .post('/api/v1/usuarios/login')
      .send({ email: 'dairo@gmail.com', password: 'ClaveIncorrecta' })
      .expect(401);

    expect(respuesta.body.message).toBe('Credenciales incorrectas');
    expect(respuesta.body.error).toBe('Unauthorized');
  });

  it('lista usuarios con el DTO de respuesta', async () => {
    const respuesta = await request(app.getHttpServer())
      .get('/api/v1/usuarios')
      .expect(200);

    expect(respuesta.body).toEqual([
      {
        id: USUARIO_ID,
        nombre: 'Dairo Montiel',
        email: 'dairo@gmail.com',
        rol: RolUsuario.USER,
      },
    ]);
  });
});
