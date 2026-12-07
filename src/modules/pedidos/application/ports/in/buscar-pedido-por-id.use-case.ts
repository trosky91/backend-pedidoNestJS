import type { Pedido } from '../../../domain/entities/pedido.entity.js';
import type { BuscarPedidoQuery } from '../../queries/buscar-pedido.query.js';

export interface BuscarPedidoPorIdUseCase {
  execute(query: BuscarPedidoQuery): Promise<Pedido | null>;
}

export const BUSCAR_PEDIDO_POR_ID_USE_CASE = 'BUSCAR_PEDIDO_POR_ID_USE_CASE';
