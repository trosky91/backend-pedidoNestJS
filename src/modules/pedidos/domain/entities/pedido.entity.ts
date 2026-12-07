import {
  EstadoPedido,
  ESTADOS_PEDIDO,
  TRANSICIONES_ESTADO,
} from '../constants/estado-pedido.js';
import { PedidoInvalidoException } from '../exceptions/pedido-invalido.exception.js';
import { Dinero } from '../value-objects/dinero.vo.js';

export { EstadoPedido } from '../constants/estado-pedido.js';

export interface CrearPedidoProps {
  fecha: Date;
  fechaEnvio?: Date | null;
  fechaEntrega?: Date | null;
  cliente: string;
  proveedor: string;
  valor: number;
  estado?: EstadoPedido;
  pais: string;
  departamento: string;
  ciudad: string;
  nomenclaturaVivienda: string;
  propina?: number;
}

export class Pedido {
  constructor(
    public readonly id: string | null,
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
    this.fecha = this.fechaValida(fecha, 'La fecha es obligatoria');
    this.fechaEnvio = this.fechaOpcional(fechaEnvio, 'La fecha de envío');
    this.fechaEntrega = this.fechaOpcional(fechaEntrega, 'La fecha de entrega');

    this.cliente = this.textoRequerido(cliente, 'El cliente es obligatorio');
    this.proveedor = this.textoRequerido(
      proveedor,
      'El proveedor es obligatorio',
    );
    this.pais = this.textoRequerido(pais, 'El país es obligatorio');
    this.departamento = this.textoRequerido(
      departamento,
      'El departamento es obligatorio',
    );
    this.ciudad = this.textoRequerido(ciudad, 'La ciudad es obligatoria');
    this.nomenclaturaVivienda = this.textoRequerido(
      nomenclaturaVivienda,
      'La nomenclatura de la vivienda es obligatoria',
    );

    this.valor = Dinero.crear(valor, 'El valor no puede ser negativo').cantidad;
    this.propina = Dinero.crear(
      propina,
      'La propina no puede ser negativa',
    ).cantidad;

    this.validar();
  }

  /**
   * Valida y construye un pedido nuevo. El identificador lo asigna la
   * persistencia, por eso aquí todavía no existe.
   */
  static crear(props: CrearPedidoProps): Pedido {
    return new Pedido(
      null,
      props.fecha,
      props.fechaEnvio ?? null,
      props.fechaEntrega ?? null,
      props.cliente,
      props.proveedor,
      props.valor,
      props.estado ?? EstadoPedido.PENDIENTE,
      props.pais,
      props.departamento,
      props.ciudad,
      props.nomenclaturaVivienda,
      props.propina ?? 0,
    );
  }

  /**
   * Aplica cambios parciales, valida el estado resultante y comprueba que la
   * transición de estado sea legal. Devuelve una entidad nueva.
   */
  actualizar(cambios: Partial<Omit<Pedido, 'id'>>): Pedido {
    const estado = cambios.estado !== undefined ? cambios.estado : this.estado;

    if (estado !== this.estado) {
      this.validarTransicion(estado);
    }

    return new Pedido(
      this.id,
      cambios.fecha !== undefined ? cambios.fecha : this.fecha,
      cambios.fechaEnvio !== undefined ? cambios.fechaEnvio : this.fechaEnvio,
      cambios.fechaEntrega !== undefined
        ? cambios.fechaEntrega
        : this.fechaEntrega,
      cambios.cliente !== undefined ? cambios.cliente : this.cliente,
      cambios.proveedor !== undefined ? cambios.proveedor : this.proveedor,
      cambios.valor !== undefined ? cambios.valor : this.valor,
      estado,
      cambios.pais !== undefined ? cambios.pais : this.pais,
      cambios.departamento !== undefined
        ? cambios.departamento
        : this.departamento,
      cambios.ciudad !== undefined ? cambios.ciudad : this.ciudad,
      cambios.nomenclaturaVivienda !== undefined
        ? cambios.nomenclaturaVivienda
        : this.nomenclaturaVivienda,
      cambios.propina !== undefined ? cambios.propina : this.propina,
    );
  }

  private validar(): void {
    if (!ESTADOS_PEDIDO.includes(this.estado)) {
      throw new PedidoInvalidoException(
        `El estado "${String(this.estado)}" no es válido`,
      );
    }

    if (
      this.fechaEnvio !== null &&
      this.fechaEnvio.getTime() < this.fecha.getTime()
    ) {
      throw new PedidoInvalidoException(
        'La fecha de envío no puede ser anterior a la fecha del pedido',
      );
    }

    if (this.fechaEntrega !== null) {
      const referencia = this.fechaEnvio ?? this.fecha;

      if (this.fechaEntrega.getTime() < referencia.getTime()) {
        throw new PedidoInvalidoException(
          'La fecha de entrega no puede ser anterior a la fecha de envío',
        );
      }
    }
  }

  private validarTransicion(nuevoEstado: EstadoPedido): void {
    const permitidos = TRANSICIONES_ESTADO[this.estado] ?? [];

    if (!permitidos.includes(nuevoEstado)) {
      throw new PedidoInvalidoException(
        `No se puede pasar de ${this.estado} a ${nuevoEstado}`,
      );
    }
  }

  private textoRequerido(
    valor: string | null | undefined,
    mensaje: string,
  ): string {
    if (typeof valor !== 'string' || valor.trim().length === 0) {
      throw new PedidoInvalidoException(mensaje);
    }

    return valor.trim();
  }

  private fechaValida(valor: Date | null | undefined, mensaje: string): Date {
    if (!(valor instanceof Date) || Number.isNaN(valor.getTime())) {
      throw new PedidoInvalidoException(mensaje);
    }

    return valor;
  }

  private fechaOpcional(
    valor: Date | null | undefined,
    campo: string,
  ): Date | null {
    if (valor === null || valor === undefined) {
      return null;
    }

    if (!(valor instanceof Date) || Number.isNaN(valor.getTime())) {
      throw new PedidoInvalidoException(`${campo} no es una fecha válida`);
    }

    return valor;
  }
}
