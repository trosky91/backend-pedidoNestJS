import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { PedidoRepository } from './infrastructure/persistence/repositories/pedido.repository.js';

import {
  PedidoSchema,
  PedidoSchemaDefinition,
} from './infrastructure/persistence/schemas/pedido.schema.js';

import { PedidosController } from './presentation/controllers/pedidos.controller.js';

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
  providers: [PedidoRepository],
  exports: [PedidoRepository],
})
export class PedidosModule {}