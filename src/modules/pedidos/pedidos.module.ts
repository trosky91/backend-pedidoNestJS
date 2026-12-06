import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { PedidoRepository } from './infrastructure/persistence/repositories/pedido.repository.js';

import {
  PedidoSchema,
  PedidoSchemaDefinition,
} from './infrastructure/persistence/schemas/pedido.schema.js';

import { PedidosController } from './presentation/controllers/pedidos.controller.js';

import { PEDIDO_REPOSITORY } from './domain/ports/pedido.repository.port.js';
import { ListarPedidosUseCase } from './application/use-cases/listar-pedidos.use-case.js';
import { CrearPedidoUseCase } from './application/use-cases/crear-pedido.use-case.js';
import { BuscarPedidoPorIdUseCase } from './application/use-cases/buscar-pedido-por-id.use-case.js';
import { ActualizarPedidoUseCase } from './application/use-cases/actualizar-pedido.use-case.js';
import { EliminarPedidoUseCase } from './application/use-cases/eliminar-pedido.use-case.js';
@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: PedidoSchema.name,
        schema: PedidoSchemaDefinition,
      },
    ]),
  ],
  controllers: [PedidosController],
  providers: [
    PedidoRepository,
    ListarPedidosUseCase,
    CrearPedidoUseCase,
    BuscarPedidoPorIdUseCase,
    ActualizarPedidoUseCase,
    EliminarPedidoUseCase,
    {
      provide: PEDIDO_REPOSITORY,
      useExisting: PedidoRepository,
    },
  ],
  exports: [PedidoRepository, PEDIDO_REPOSITORY],
})
export class PedidosModule {}
