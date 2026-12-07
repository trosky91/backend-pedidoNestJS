import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { UsersModule } from '../users/users.module.js';
import { PEDIDO_REPOSITORY } from './domain/ports/out/pedido.repository.port.js';
import { CREAR_PEDIDO_USE_CASE } from './application/ports/in/crear-pedido.use-case.js';
import { LISTAR_PEDIDOS_USE_CASE } from './application/ports/in/listar-pedidos.use-case.js';
import { BUSCAR_PEDIDO_POR_ID_USE_CASE } from './application/ports/in/buscar-pedido-por-id.use-case.js';
import { ACTUALIZAR_PEDIDO_USE_CASE } from './application/ports/in/actualizar-pedido.use-case.js';
import { ELIMINAR_PEDIDO_USE_CASE } from './application/ports/in/eliminar-pedido.use-case.js';
import { CrearPedidoService } from './application/services/crear-pedido.service.js';
import { ListarPedidosService } from './application/services/listar-pedidos.service.js';
import { BuscarPedidoPorIdService } from './application/services/buscar-pedido-por-id.service.js';
import { ActualizarPedidoService } from './application/services/actualizar-pedido.service.js';
import { EliminarPedidoService } from './application/services/eliminar-pedido.service.js';
import { PedidoMongoAdapter } from './infrastructure/persistence/adapters/pedido-mongo.adapter.js';
import {
  PedidoSchema,
  PedidoSchemaDefinition,
} from './infrastructure/persistence/schemas/pedido.schema.js';
import { PedidosController } from './entrypoints/rest/v1/controllers/pedidos.controller.js';

@Module({
  imports: [
    UsersModule,
    MongooseModule.forFeature([
      {
        name: PedidoSchema.name,
        schema: PedidoSchemaDefinition,
      },
    ]),
  ],
  controllers: [PedidosController],
  providers: [
    { provide: PEDIDO_REPOSITORY, useClass: PedidoMongoAdapter },
    { provide: CREAR_PEDIDO_USE_CASE, useClass: CrearPedidoService },
    { provide: LISTAR_PEDIDOS_USE_CASE, useClass: ListarPedidosService },
    {
      provide: BUSCAR_PEDIDO_POR_ID_USE_CASE,
      useClass: BuscarPedidoPorIdService,
    },
    { provide: ACTUALIZAR_PEDIDO_USE_CASE, useClass: ActualizarPedidoService },
    { provide: ELIMINAR_PEDIDO_USE_CASE, useClass: EliminarPedidoService },
  ],
  exports: [PEDIDO_REPOSITORY],
})
export class PedidosModule {}
