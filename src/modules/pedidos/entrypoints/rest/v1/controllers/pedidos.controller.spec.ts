import { INestApplication } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { configureApp } from '../../../../../../app.setup.js';
import { PEDIDO_REPOSITORY } from '../../../../domain/ports/out/pedido.repository.port.js';
import type { PedidoRepositoryPort } from '../../../../domain/ports/out/pedido.repository.port.js';
import {
  EstadoPedido,
  Pedido,
} from '../../../../domain/entities/pedido.entity.js';
import { ACTUALIZAR_PEDIDO_USE_CASE } from '../../../../application/ports/in/actualizar-pedido.use-case.js';
import { BUSCAR_PEDIDO_POR_ID_USE_CASE } from '../../../../application/ports/in/buscar-pedido-por-id.use-case.js';
import { CREAR_PEDIDO_USE_CASE } from '../../../../application/ports/in/crear-pedido.use-case.js';
import { ELIMINAR_PEDIDO_USE_CASE } from '../../../../application/ports/in/eliminar-pedido.use-case.js';
import { LISTAR_PEDIDOS_USE_CASE } from '../../../../application/ports/in/listar-pedidos.use-case.js';
import { ActualizarPedidoService } from '../../../../application/services/actualizar-pedido.service.js';
import { BuscarPedidoPorIdService } from '../../../../application/services/buscar-pedido-por-id.service.js';
import { CrearPedidoService } from '../../../../application/services/crear-pedido.service.js';
import { EliminarPedidoService } from '../../../../application/services/eliminar-pedido.service.js';
import { ListarPedidosService } from '../../../../application/services/listar-pedidos.service.js';
import { JwtAuthGuard } from '../../../../../users/infrastructure/auth/jwt-auth.guard.js';
import { RolesGuard } from '../../../../../users/infrastructure/auth/roles.guard.js';
import { PedidosController } from './pedidos.controller.js';

const PEDIDO_ID = '675f1b2c3d4e5f6a7b8c9d0e';

const crearPedido = (cambios: Partial<Pedido> = {}): Pedido =>
  new Pedido(
    PEDIDO_ID,
    cambios.fecha ?? new Date('2026-01-10T10:00:00.000Z'),
    cambios.fechaEnvio ?? null,
    cambios.fechaEntrega ?? null,
    cambios.cliente ?? 'Ana Pérez',
    cambios.proveedor ?? 'Distribuidora Central',
    cambios.valor ?? 150000,
    cambios.estado ?? EstadoPedido.PENDIENTE,
    cambios.pais ?? 'Colombia',
    cambios.departamento ?? 'Bolívar',
    cambios.ciudad ?? 'Cartagena',
    cambios.nomenclaturaVivienda ?? 'Calle 30 # 20-15',
    cambios.propina ?? 0,
  );

describe('PedidosController (v1)', () => {
  let app: INestApplication<App>;
  let repositorio: PedidoRepositoryPort;
  let crearMock: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    crearMock = vi.fn(async (pedido: Pedido) => crearPedido(pedido));
    repositorio = {
      crear: crearMock,
      listar: vi.fn(async () => [crearPedido()]),
      buscarPorId: vi.fn(async () => crearPedido()),
      actualizar: vi.fn(async (_id: string, pedido: Pedido) => pedido),
      eliminar: vi.fn(async () => true),
    };

    const moduleFixture: TestingModule = await Test.createTestingModule({
      controllers: [PedidosController],
      providers: [
        { provide: PEDIDO_REPOSITORY, useValue: repositorio },
        { provide: CREAR_PEDIDO_USE_CASE, useClass: CrearPedidoService },
        { provide: LISTAR_PEDIDOS_USE_CASE, useClass: ListarPedidosService },
        {
          provide: BUSCAR_PEDIDO_POR_ID_USE_CASE,
          useClass: BuscarPedidoPorIdService,
        },
        {
          provide: ACTUALIZAR_PEDIDO_USE_CASE,
          useClass: ActualizarPedidoService,
        },
        { provide: ELIMINAR_PEDIDO_USE_CASE, useClass: EliminarPedidoService },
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

  it('crea un pedido y responde el DTO de salida', async () => {
    const respuesta = await request(app.getHttpServer())
      .post('/api/v1/pedidos')
      .send({
        fecha: '2026-01-10T10:00:00.000Z',
        cliente: 'Ana Pérez',
        proveedor: 'Distribuidora Central',
        valor: 150000,
        pais: 'Colombia',
        departamento: 'Bolívar',
        ciudad: 'Cartagena',
        nomenclaturaVivienda: 'Calle 30 # 20-15',
      })
      .expect(201);

    expect(respuesta.body.id).toBe(PEDIDO_ID);
    expect(respuesta.body.estado).toBe(EstadoPedido.PENDIENTE);
    expect(respuesta.body).not.toHaveProperty('_id');
    expect(crearMock).toHaveBeenCalledOnce();
  });

  it('rechaza un valor negativo', async () => {
    const respuesta = await request(app.getHttpServer())
      .post('/api/v1/pedidos')
      .send({
        fecha: '2026-01-10T10:00:00.000Z',
        cliente: 'Ana Pérez',
        proveedor: 'Distribuidora Central',
        valor: -1,
        pais: 'Colombia',
        departamento: 'Bolívar',
        ciudad: 'Cartagena',
        nomenclaturaVivienda: 'Calle 30 # 20-15',
      })
      .expect(400);

    expect(respuesta.body.message).toContain('El valor no puede ser negativo');
  });

  it('rechaza una regla de dominio con el filtro de excepciones', async () => {
    const respuesta = await request(app.getHttpServer())
      .post('/api/v1/pedidos')
      .send({
        fecha: '2026-01-10T10:00:00.000Z',
        fechaEnvio: '2026-01-09T10:00:00.000Z',
        cliente: 'Ana Pérez',
        proveedor: 'Distribuidora Central',
        valor: 150000,
        pais: 'Colombia',
        departamento: 'Bolívar',
        ciudad: 'Cartagena',
        nomenclaturaVivienda: 'Calle 30 # 20-15',
      })
      .expect(400);

    expect(respuesta.body.message).toBe(
      'La fecha de envío no puede ser anterior a la fecha del pedido',
    );
    expect(respuesta.body.error).toBe('Bad Request');
  });

  it('rechaza campos que no forman parte del contrato', async () => {
    await request(app.getHttpServer())
      .post('/api/v1/pedidos')
      .send({
        fecha: '2026-01-10T10:00:00.000Z',
        cliente: 'Ana Pérez',
        proveedor: 'Distribuidora Central',
        valor: 150000,
        pais: 'Colombia',
        departamento: 'Bolívar',
        ciudad: 'Cartagena',
        nomenclaturaVivienda: 'Calle 30 # 20-15',
        descuento: 10,
      })
      .expect(400);
  });

  it('lista pedidos con el mapper de respuesta', async () => {
    const respuesta = await request(app.getHttpServer())
      .get('/api/v1/pedidos')
      .expect(200);

    expect(respuesta.body).toHaveLength(1);
    expect(respuesta.body[0].id).toBe(PEDIDO_ID);
    expect(respuesta.body[0]).not.toHaveProperty('_id');
  });

  it('actualiza un pedido validando la transición de estado', async () => {
    const respuesta = await request(app.getHttpServer())
      .patch(`/api/v1/pedidos/${PEDIDO_ID}`)
      .send({
        estado: 'ENVIADO',
        fechaEnvio: '2026-01-11T10:00:00.000Z',
      })
      .expect(200);

    expect(respuesta.body.estado).toBe(EstadoPedido.ENVIADO);
  });

  it('rechaza una transición de estado no permitida', async () => {
    repositorio.buscarPorId = vi.fn(async () =>
      crearPedido({ estado: EstadoPedido.ENTREGADO }),
    );

    const respuesta = await request(app.getHttpServer())
      .patch(`/api/v1/pedidos/${PEDIDO_ID}`)
      .send({ estado: 'PENDIENTE' })
      .expect(400);

    expect(respuesta.body.message).toContain('No se puede pasar');
  });

  it('responde 400 cuando el identificador no es un ObjectId', async () => {
    await request(app.getHttpServer()).get('/api/v1/pedidos/abc').expect(400);
  });

  it('responde 404 cuando el pedido no existe', async () => {
    repositorio.buscarPorId = vi.fn(async () => null);

    await request(app.getHttpServer())
      .get(`/api/v1/pedidos/${PEDIDO_ID}`)
      .expect(404);
  });
});
