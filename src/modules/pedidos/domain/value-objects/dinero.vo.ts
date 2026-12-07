import { PedidoInvalidoException } from '../exceptions/pedido-invalido.exception.js';

/**
 * Objeto de valor monetario del dominio de pedidos. Un `Dinero` nunca
 * representa cantidades negativas ni valores no finitos.
 */
export class Dinero {
  private constructor(public readonly cantidad: number) {}

  static crear(cantidad: number, mensajeNegativo: string): Dinero {
    if (!Number.isFinite(cantidad) || cantidad < 0) {
      throw new PedidoInvalidoException(mensajeNegativo);
    }

    return new Dinero(cantidad);
  }

  sumar(otro: Dinero): Dinero {
    return new Dinero(this.cantidad + otro.cantidad);
  }

  equals(otro: Dinero): boolean {
    return this.cantidad === otro.cantidad;
  }
}
