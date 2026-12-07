import { describe, expect, it } from 'vitest';

import { PedidoInvalidoException } from '../exceptions/pedido-invalido.exception.js';
import { Dinero } from './dinero.vo.js';

const MENSAJE = 'El valor no puede ser negativo';

describe('Dinero', () => {
  it('representa una cantidad válida', () => {
    const dinero = Dinero.crear(150000, MENSAJE);

    expect(dinero.cantidad).toBe(150000);
  });

  it('suma dos cantidades sin modificar los originales', () => {
    const total = Dinero.crear(100, MENSAJE).sumar(Dinero.crear(50, MENSAJE));

    expect(total.cantidad).toBe(150);
  });

  it('rechaza cantidades negativas con el mensaje de la regla', () => {
    expect(() => Dinero.crear(-1, MENSAJE)).toThrow(
      new PedidoInvalidoException(MENSAJE),
    );
  });

  it('rechaza cantidades no finitas', () => {
    expect(() => Dinero.crear(Number.NaN, MENSAJE)).toThrow(
      PedidoInvalidoException,
    );
    expect(() => Dinero.crear(Number.POSITIVE_INFINITY, MENSAJE)).toThrow(
      PedidoInvalidoException,
    );
  });
});
