import { Inject, Injectable } from '@nestjs/common';

import { Pedido } from '../../domain/entities/pedido.entity.js';
import { PEDIDO_REPOSITORY } from '../../domain/ports/out/pedido.repository.port.js';
import type { PedidoRepositoryPort } from '../../domain/ports/out/pedido.repository.port.js';
import type { ActualizarPedidoCommand } from '../commands/actualizar-pedido.command.js';
import { PedidoApplicationMapper } from '../mappers/pedido-application.mapper.js';
import type { ActualizarPedidoUseCase } from '../ports/in/actualizar-pedido.use-case.js';

@Injectable()
export class ActualizarPedidoService implements ActualizarPedidoUseCase {
  constructor(
    @Inject(PEDIDO_REPOSITORY)
    private readonly repository: PedidoRepositoryPort,
  ) {}

  async execute(command: ActualizarPedidoCommand): Promise<Pedido | null> {
    const actual = await this.repository.buscarPorId(command.id);

    if (!actual) {
      return null;
    }

    const cambios = PedidoApplicationMapper.toActualizarProps(command);
    const actualizado = actual.actualizar(cambios);

    return this.repository.actualizar(command.id, actualizado);
  }
}
