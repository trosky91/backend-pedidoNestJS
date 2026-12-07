import type { ActualizarPedidoCommand } from '../../../../application/commands/actualizar-pedido.command.js';
import type { CrearPedidoCommand } from '../../../../application/commands/crear-pedido.command.js';
import type { EliminarPedidoCommand } from '../../../../application/commands/eliminar-pedido.command.js';
import { BuscarPedidoQuery } from '../../../../application/queries/buscar-pedido.query.js';
import { ListarPedidosQuery } from '../../../../application/queries/listar-pedidos.query.js';
import type { ActualizarPedidoRequestDto } from '../dtos/request/actualizar-pedido.request.dto.js';
import type { CrearPedidoRequestDto } from '../dtos/request/crear-pedido.request.dto.js';

/**
 * Convierte los DTO HTTP en DTO de aplicación. Es el único punto que conoce
 * ambos mundos.
 */
export class PedidoRequestMapper {
  static toCrearCommand(dto: CrearPedidoRequestDto): CrearPedidoCommand {
    return {
      fecha: dto.fecha,
      fechaEnvio: dto.fechaEnvio ?? null,
      fechaEntrega: dto.fechaEntrega ?? null,
      cliente: dto.cliente,
      proveedor: dto.proveedor,
      valor: dto.valor,
      estado: dto.estado,
      pais: dto.pais,
      departamento: dto.departamento,
      ciudad: dto.ciudad,
      nomenclaturaVivienda: dto.nomenclaturaVivienda,
      propina: dto.propina,
    };
  }

  static toActualizarCommand(
    id: string,
    dto: ActualizarPedidoRequestDto,
  ): ActualizarPedidoCommand {
    return {
      id,
      fecha: dto.fecha,
      fechaEnvio: dto.fechaEnvio,
      fechaEntrega: dto.fechaEntrega,
      cliente: dto.cliente,
      proveedor: dto.proveedor,
      valor: dto.valor,
      estado: dto.estado,
      pais: dto.pais,
      departamento: dto.departamento,
      ciudad: dto.ciudad,
      nomenclaturaVivienda: dto.nomenclaturaVivienda,
      propina: dto.propina,
    };
  }

  static toEliminarCommand(id: string): EliminarPedidoCommand {
    return { id };
  }

  static toBuscarQuery(id: string): BuscarPedidoQuery {
    return new BuscarPedidoQuery(id);
  }

  static toListarQuery(): ListarPedidosQuery {
    return new ListarPedidosQuery();
  }
}
