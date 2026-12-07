import { describe, expect, it } from 'vitest';

import { CrearPedidoProps, EstadoPedido, Pedido } from './pedido.entity.js';
import { PedidoInvalidoException } from '../exceptions/pedido-invalido.exception.js';

const PEDIDO_BASE: CrearPedidoProps = {
  fecha: new Date('2026-01-10T10:00:00.000Z'),
  cliente: 'Ana Pérez',
  proveedor: 'Distribuidora Central',
  valor: 150000,
  pais: 'Colombia',
  departamento: 'Bolívar',
  ciudad: 'Cartagena',
  nomenclaturaVivienda: 'Calle 30 # 20-15',
};

describe('Pedido', () => {
  it('crea un pedido válido con estado y propina por defecto', () => {
    const pedido = Pedido.crear(PEDIDO_BASE);

    expect(pedido.id).toBeNull();
    expect(pedido.estado).toBe(EstadoPedido.PENDIENTE);
    expect(pedido.propina).toBe(0);
    expect(pedido.cliente).toBe('Ana Pérez');
  });

  it('recorta los espacios de los textos', () => {
    const pedido = Pedido.crear({
      ...PEDIDO_BASE,
      cliente: '  Ana Pérez  ',
      ciudad: '  Cartagena ',
    });

    expect(pedido.cliente).toBe('Ana Pérez');
    expect(pedido.ciudad).toBe('Cartagena');
  });

  it('rechaza un cliente vacío', () => {
    expect(() => Pedido.crear({ ...PEDIDO_BASE, cliente: '   ' })).toThrow(
      PedidoInvalidoException,
    );
  });

  it('rechaza un valor negativo', () => {
    expect(() => Pedido.crear({ ...PEDIDO_BASE, valor: -1 })).toThrow(
      PedidoInvalidoException,
    );
  });

  it('rechaza una fecha de envío anterior a la fecha del pedido', () => {
    expect(() =>
      Pedido.crear({
        ...PEDIDO_BASE,
        fechaEnvio: new Date('2026-01-09T10:00:00.000Z'),
      }),
    ).toThrow(PedidoInvalidoException);
  });

  it('permite la transición PENDIENTE -> ENVIADO', () => {
    const pedido = Pedido.crear(PEDIDO_BASE);
    const actualizado = pedido.actualizar({
      estado: EstadoPedido.ENVIADO,
      fechaEnvio: new Date('2026-01-11T10:00:00.000Z'),
    });

    expect(actualizado.estado).toBe(EstadoPedido.ENVIADO);
  });

  it('rechaza una transición desde ENTREGADO', () => {
    const entregado = Pedido.crear({
      ...PEDIDO_BASE,
      estado: EstadoPedido.ENTREGADO,
    });

    expect(() =>
      entregado.actualizar({ estado: EstadoPedido.PENDIENTE }),
    ).toThrow(PedidoInvalidoException);
  });

  it('rechaza una actualización con fecha de entrega inválida', () => {
    const pedido = Pedido.crear(PEDIDO_BASE);

    expect(() =>
      pedido.actualizar({
        fechaEnvio: new Date('2026-01-12T10:00:00.000Z'),
        fechaEntrega: new Date('2026-01-11T10:00:00.000Z'),
      }),
    ).toThrow(PedidoInvalidoException);
  });
});
