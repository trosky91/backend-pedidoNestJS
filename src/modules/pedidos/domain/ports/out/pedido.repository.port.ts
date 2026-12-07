import type { Pedido } from '../../entities/pedido.entity.js';

export interface PedidoRepositoryPort {
  crear(pedido: Pedido): Promise<Pedido>;

  listar(): Promise<Pedido[]>;

  buscarPorId(id: string): Promise<Pedido | null>;

  actualizar(id: string, pedido: Pedido): Promise<Pedido | null>;

  eliminar(id: string): Promise<boolean>;
}

export const PEDIDO_REPOSITORY = 'PEDIDO_REPOSITORY';
