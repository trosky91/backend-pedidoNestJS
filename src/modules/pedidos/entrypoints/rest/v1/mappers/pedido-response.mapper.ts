import type { Pedido } from '../../../../domain/entities/pedido.entity.js';
import { PedidoResponseDto } from '../dtos/response/pedido.response.dto.js';

export class PedidoResponseMapper {
  static toResponse(pedido: Pedido): PedidoResponseDto {
    const dto = new PedidoResponseDto();

    dto.id = pedido.id ?? '';
    dto.fecha = pedido.fecha;
    dto.fechaEnvio = pedido.fechaEnvio;
    dto.fechaEntrega = pedido.fechaEntrega;
    dto.cliente = pedido.cliente;
    dto.proveedor = pedido.proveedor;
    dto.valor = pedido.valor;
    dto.estado = pedido.estado;
    dto.pais = pedido.pais;
    dto.departamento = pedido.departamento;
    dto.ciudad = pedido.ciudad;
    dto.nomenclaturaVivienda = pedido.nomenclaturaVivienda;
    dto.propina = pedido.propina;

    return dto;
  }

  static toResponseList(pedidos: Pedido[]): PedidoResponseDto[] {
    return pedidos.map((pedido) => PedidoResponseMapper.toResponse(pedido));
  }
}
