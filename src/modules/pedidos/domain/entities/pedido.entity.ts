export enum EstadoPedido {
  PENDIENTE = 'PENDIENTE',
  ENVIADO = 'ENVIADO',
  ENTREGADO = 'ENTREGADO',
  CANCELADO = 'CANCELADO',
}

export class Pedido {
  constructor(
    public readonly id: string,
    public fecha: Date,
    public fechaEnvio: Date | null,
    public fechaEntrega: Date | null,
    public cliente: string,
    public proveedor: string,
    public valor: number,
    public estado: EstadoPedido,
    public pais: string,
    public departamento: string,
    public ciudad: string,
    public nomenclaturaVivienda: string,
    public propina: number,
  ) {
    if (!cliente.trim()) {
      throw new Error('El cliente es obligatorio');
    }

    if (!proveedor.trim()) {
      throw new Error('El proveedor es obligatorio');
    }

    if (valor < 0 || propina < 0) {
      throw new Error('El valor y la propina no pueden ser negativos');
    }
  }
}
