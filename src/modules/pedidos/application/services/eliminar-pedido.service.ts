import { Inject, Injectable } from '@nestjs/common';

import { PEDIDO_REPOSITORY } from '../../domain/ports/out/pedido.repository.port.js';
import type { PedidoRepositoryPort } from '../../domain/ports/out/pedido.repository.port.js';
import type { EliminarPedidoCommand } from '../commands/eliminar-pedido.command.js';
import type { EliminarPedidoUseCase } from '../ports/in/eliminar-pedido.use-case.js';

@Injectable()
export class EliminarPedidoService implements EliminarPedidoUseCase {
  constructor(
    @Inject(PEDIDO_REPOSITORY)
    private readonly repository: PedidoRepositoryPort,
  ) {}

  async execute(command: EliminarPedidoCommand): Promise<boolean> {
    return this.repository.eliminar(command.id);
  }
}
