
import { Pedido } from '../entities/pedido.entity.js';

export interface PedidoRepositoryPort {
  crear(datos: Omit<Pedido, 'id'>): Promise<Pedido>;

  listar(): Promise<Pedido[]>;

  buscarPorId(id: string): Promise<Pedido | null>;

  actualizar(
    id: string,
    datos: Partial<Omit<Pedido, 'id'>>,
  ): Promise<Pedido | null>;

  eliminar(id: string): Promise<boolean>;
}

export const PEDIDO_REPOSITORY = 'PEDIDO_REPOSITORY';