import type { Pedido } from '../../../domain/entities/pedido.entity.js';
import type { ActualizarPedidoCommand } from '../../commands/actualizar-pedido.command.js';

export interface ActualizarPedidoUseCase {
  execute(command: ActualizarPedidoCommand): Promise<Pedido | null>;
}

export const ACTUALIZAR_PEDIDO_USE_CASE = 'ACTUALIZAR_PEDIDO_USE_CASE';
