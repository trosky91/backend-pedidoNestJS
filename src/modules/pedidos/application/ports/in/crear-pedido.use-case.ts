import type { Pedido } from '../../../domain/entities/pedido.entity.js';
import type { CrearPedidoCommand } from '../../commands/crear-pedido.command.js';

export interface CrearPedidoUseCase {
  execute(command: CrearPedidoCommand): Promise<Pedido>;
}

export const CREAR_PEDIDO_USE_CASE = 'CREAR_PEDIDO_USE_CASE';
