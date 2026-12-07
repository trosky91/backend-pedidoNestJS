import type { Pedido } from '../../domain/entities/pedido.entity.js';
import type { ActualizarPedidoCommand } from '../commands/actualizar-pedido.command.js';
import type { CrearPedidoCommand } from '../commands/crear-pedido.command.js';

/**
 * Traduce los DTO de aplicación a las estructuras que entiende el dominio.
 * No conoce HTTP ni Mongoose.
 */
export class PedidoApplicationMapper {
  static toCrearProps(command: CrearPedidoCommand) {
    return {
      fecha: command.fecha,
      fechaEnvio: command.fechaEnvio,
      fechaEntrega: command.fechaEntrega,
      cliente: command.cliente,
      proveedor: command.proveedor,
      valor: command.valor,
      estado: command.estado,
      pais: command.pais,
      departamento: command.departamento,
      ciudad: command.ciudad,
      nomenclaturaVivienda: command.nomenclaturaVivienda,
      propina: command.propina,
    };
  }

  static toActualizarProps(
    command: ActualizarPedidoCommand,
  ): Partial<Omit<Pedido, 'id'>> {
    return {
      fecha: command.fecha,
      fechaEnvio: command.fechaEnvio,
      fechaEntrega: command.fechaEntrega,
      cliente: command.cliente,
      proveedor: command.proveedor,
      valor: command.valor,
      estado: command.estado,
      pais: command.pais,
      departamento: command.departamento,
      ciudad: command.ciudad,
      nomenclaturaVivienda: command.nomenclaturaVivienda,
      propina: command.propina,
    };
  }
}
