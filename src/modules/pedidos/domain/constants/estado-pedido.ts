export enum EstadoPedido {
  PENDIENTE = 'PENDIENTE',
  ENVIADO = 'ENVIADO',
  ENTREGADO = 'ENTREGADO',
  CANCELADO = 'CANCELADO',
}

export const ESTADOS_PEDIDO: readonly EstadoPedido[] =
  Object.values(EstadoPedido);

/**
 * Transiciones permitidas del ciclo de vida de un pedido.
 * Un pedido entregado o cancelado ya no cambia de estado.
 */
export const TRANSICIONES_ESTADO: Record<
  EstadoPedido,
  readonly EstadoPedido[]
> = {
  [EstadoPedido.PENDIENTE]: [EstadoPedido.ENVIADO, EstadoPedido.CANCELADO],
  [EstadoPedido.ENVIADO]: [EstadoPedido.ENTREGADO, EstadoPedido.CANCELADO],
  [EstadoPedido.ENTREGADO]: [],
  [EstadoPedido.CANCELADO]: [],
};
