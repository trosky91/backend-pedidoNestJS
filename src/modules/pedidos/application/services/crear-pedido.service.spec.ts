import { describe, expect, it, vi } from 'vitest';

import { Pedido, EstadoPedido } from '../../domain/entities/pedido.entity.js';
import { PedidoInvalidoException } from '../../domain/exceptions/pedido-invalido.exception.js';
import type { PedidoRepositoryPort } from '../../domain/ports/out/pedido.repository.port.js';
import { CrearPedidoService } from './crear-pedido.service.js';

const COMMAND = {
  fecha: new Date('2026-01-10T10:00:00.000Z'),
  cliente: 'Ana Pérez',
  proveedor: 'Distribuidora Central',
  valor: 150000,
  pais: 'Colombia',
  departamento: 'Bolívar',
  ciudad: 'Cartagena',
  nomenclaturaVivienda: 'Calle 30 # 20-15',
};

const crearRepositorio = () => {
  const crear = vi.fn(async (pedido: Pedido) => pedido);
  const repositorio: PedidoRepositoryPort = {
    crear,
    listar: vi.fn(async () => []),
    buscarPorId: vi.fn(async () => null),
    actualizar: vi.fn(async (_id: string, pedido: Pedido) => pedido),
    eliminar: vi.fn(async () => true),
  };

  return { repositorio, crear };
};

describe('CrearPedidoService', () => {
  it('construye la entidad de dominio y la persiste', async () => {
    const { repositorio, crear } = crearRepositorio();
    const servicio = new CrearPedidoService(repositorio);

    const pedido = await servicio.execute(COMMAND);

    expect(pedido.estado).toBe(EstadoPedido.PENDIENTE);
    expect(crear).toHaveBeenCalledOnce();
    expect(crear).toHaveBeenCalledWith(
      expect.objectContaining({
        cliente: 'Ana Pérez',
        valor: 150000,
        propina: 0,
      }),
    );
  });

  it('no persiste un pedido con valor negativo', async () => {
    const { repositorio, crear } = crearRepositorio();
    const servicio = new CrearPedidoService(repositorio);

    await expect(
      servicio.execute({ ...COMMAND, valor: -1 }),
    ).rejects.toBeInstanceOf(PedidoInvalidoException);
    expect(crear).not.toHaveBeenCalled();
  });

  it('no persiste un pedido con una fecha inválida', async () => {
    const { repositorio, crear } = crearRepositorio();
    const servicio = new CrearPedidoService(repositorio);

    await expect(
      servicio.execute({
        ...COMMAND,
        fecha: new Date('fecha-invalida'),
      }),
    ).rejects.toBeInstanceOf(PedidoInvalidoException);
    expect(crear).not.toHaveBeenCalled();
  });
});
