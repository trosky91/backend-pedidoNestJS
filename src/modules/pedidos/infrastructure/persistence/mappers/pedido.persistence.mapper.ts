import { Pedido, EstadoPedido } from '../../../domain/entities/pedido.entity.js';
import { PedidoDocument, PedidoSchema } from '../schemas/pedido.schema.js';

export class PedidoPersistenceMapper {
  static toDomain(documento: PedidoDocument): Pedido {
    return new Pedido(
      documento._id.toString(),
      documento.fecha,
      documento.fechaEnvio ?? null,
      documento.fechaEntrega ?? null,
      documento.cliente,
      documento.proveedor,
      documento.valor,
      documento.estado as EstadoPedido,
      documento.pais,
      documento.departamento,
      documento.ciudad,
      documento.nomenclaturaVivienda,
      documento.propina,
    );
  }

  static toPersistence(
    pedido: Partial<Omit<Pedido, 'id'>>,
  ): Partial<PedidoSchema> {
    return {
      ...pedido,
    };
  }
}
