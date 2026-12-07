import type { EliminarPedidoCommand } from '../../commands/eliminar-pedido.command.js';

export interface EliminarPedidoUseCase {
  execute(command: EliminarPedidoCommand): Promise<boolean>;
}

export const ELIMINAR_PEDIDO_USE_CASE = 'ELIMINAR_PEDIDO_USE_CASE';
