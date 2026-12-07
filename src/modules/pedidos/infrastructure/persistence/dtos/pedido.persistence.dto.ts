import { EstadoPedido } from '../../../domain/constants/estado-pedido.js';

export interface PedidoPersistenceDto {
  fecha: Date;
  fechaEnvio: Date | null;
  fechaEntrega: Date | null;
  cliente: string;
  proveedor: string;
  valor: number;
  estado: EstadoPedido;
  pais: string;
  departamento: string;
  ciudad: string;
  nomenclaturaVivienda: string;
  propina: number;
}

export interface PedidoPersistenceResponseDto extends PedidoPersistenceDto {
  _id: { toString(): string };
}
