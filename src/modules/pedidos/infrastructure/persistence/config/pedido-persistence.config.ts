export const PEDIDO_COLLECTION = 'pedidos';

export const PEDIDO_INDEXES: Record<string, 1 | -1>[] = [
  { estado: 1 },
  { cliente: 1 },
  { fecha: -1 },
];
