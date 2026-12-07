import { Inject, Injectable } from '@nestjs/common';

import { Pedido } from '../../domain/entities/pedido.entity.js';
import { PEDIDO_REPOSITORY } from '../../domain/ports/out/pedido.repository.port.js';
import type { PedidoRepositoryPort } from '../../domain/ports/out/pedido.repository.port.js';
import type { ListarPedidosUseCase } from '../ports/in/listar-pedidos.use-case.js';

@Injectable()
export class ListarPedidosService implements ListarPedidosUseCase {
  constructor(
    @Inject(PEDIDO_REPOSITORY)
    private readonly repository: PedidoRepositoryPort,
  ) {}

  async execute(): Promise<Pedido[]> {
    return this.repository.listar();
  }
}
