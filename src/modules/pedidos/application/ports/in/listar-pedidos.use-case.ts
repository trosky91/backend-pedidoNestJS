import type { Pedido } from '../../../domain/entities/pedido.entity.js';
import type { ListarPedidosQuery } from '../../queries/listar-pedidos.query.js';

export interface ListarPedidosUseCase {
  execute(query: ListarPedidosQuery): Promise<Pedido[]>;
}

export const LISTAR_PEDIDOS_USE_CASE = 'LISTAR_PEDIDOS_USE_CASE';
