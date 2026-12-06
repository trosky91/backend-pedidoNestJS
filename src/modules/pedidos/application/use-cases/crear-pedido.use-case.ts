import { Inject, Injectable } from '@nestjs/common';

import { Pedido } from '../../domain/entities/pedido.entity.js';
import { PEDIDO_REPOSITORY } from '../../domain/ports/pedido.repository.port.js';
import type { PedidoRepositoryPort } from '../../domain/ports/pedido.repository.port.js';

@Injectable()
export class CrearPedidoUseCase {
  constructor(
    @Inject(PEDIDO_REPOSITORY)
    private readonly repository: PedidoRepositoryPort,
  ) {}

  async execute(datos: Omit<Pedido, 'id'>): Promise<Pedido> {
    return this.repository.crear(datos);
  }
}