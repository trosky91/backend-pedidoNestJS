import { Inject, Injectable } from '@nestjs/common';

import { Pedido } from '../../domain/entities/pedido.entity.js';
import { PEDIDO_REPOSITORY } from '../../domain/ports/out/pedido.repository.port.js';
import type { PedidoRepositoryPort } from '../../domain/ports/out/pedido.repository.port.js';
import type { BuscarPedidoQuery } from '../queries/buscar-pedido.query.js';
import type { BuscarPedidoPorIdUseCase } from '../ports/in/buscar-pedido-por-id.use-case.js';

@Injectable()
export class BuscarPedidoPorIdService implements BuscarPedidoPorIdUseCase {
  constructor(
    @Inject(PEDIDO_REPOSITORY)
    private readonly repository: PedidoRepositoryPort,
  ) {}

  async execute(query: BuscarPedidoQuery): Promise<Pedido | null> {
    return this.repository.buscarPorId(query.id);
  }
}
