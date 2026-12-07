import { Inject, Injectable } from '@nestjs/common';

import { Pedido } from '../../domain/entities/pedido.entity.js';
import { PEDIDO_REPOSITORY } from '../../domain/ports/out/pedido.repository.port.js';
import type { PedidoRepositoryPort } from '../../domain/ports/out/pedido.repository.port.js';
import type { CrearPedidoCommand } from '../commands/crear-pedido.command.js';
import { PedidoApplicationMapper } from '../mappers/pedido-application.mapper.js';
import type { CrearPedidoUseCase } from '../ports/in/crear-pedido.use-case.js';

@Injectable()
export class CrearPedidoService implements CrearPedidoUseCase {
  constructor(
    @Inject(PEDIDO_REPOSITORY)
    private readonly repository: PedidoRepositoryPort,
  ) {}

  async execute(command: CrearPedidoCommand): Promise<Pedido> {
    const pedido = Pedido.crear(PedidoApplicationMapper.toCrearProps(command));

    return this.repository.crear(pedido);
  }
}
