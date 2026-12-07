import { Pedido } from '../../../domain/entities/pedido.entity.js';
import type {
  PedidoPersistenceDto,
  PedidoPersistenceResponseDto,
} from '../dtos/pedido.persistence.dto.js';

export class PedidoPersistenceMapper {
  static toDomain(documento: PedidoPersistenceResponseDto): Pedido {
    return new Pedido(
      documento._id.toString(),
      documento.fecha,
      documento.fechaEnvio ?? null,
      documento.fechaEntrega ?? null,
      documento.cliente,
      documento.proveedor,
      documento.valor,
      documento.estado,
      documento.pais,
      documento.departamento,
      documento.ciudad,
      documento.nomenclaturaVivienda,
      documento.propina,
    );
  }

  /**
   * Se escriben los campos de forma explícita para no arrastrar `id` ni
   * propiedades ajenas al esquema cuando llega una entidad del dominio.
   */
  static toPersistence(pedido: Pedido): PedidoPersistenceDto {
    return {
      fecha: pedido.fecha,
      fechaEnvio: pedido.fechaEnvio,
      fechaEntrega: pedido.fechaEntrega,
      cliente: pedido.cliente,
      proveedor: pedido.proveedor,
      valor: pedido.valor,
      estado: pedido.estado,
      pais: pedido.pais,
      departamento: pedido.departamento,
      ciudad: pedido.ciudad,
      nomenclaturaVivienda: pedido.nomenclaturaVivienda,
      propina: pedido.propina,
    };
  }
}
