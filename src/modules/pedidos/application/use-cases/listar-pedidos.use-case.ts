import { Inject, Injectable } from '@nestjs/common';

import { Pedido } from '../../domain/entities/pedido.entity.js';
import { PEDIDO_REPOSITORY } from '../../domain/ports/pedido.repository.port.js';
import type { PedidoRepositoryPort } from '../../domain/ports/pedido.repository.port.js';

@Injectable()
export class ListarPedidosUseCase {
  constructor(
    @Inject(PEDIDO_REPOSITORY)
    private readonly repository: PedidoRepositoryPort,
  ) {}

  async execute(): Promise<Pedido[]> {
    return this.repository.listar();
  }
}