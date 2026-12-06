import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  PedidoDocument,
  PedidoSchema,
} from '../schemas/pedido.schema.js';

@Injectable()
export class PedidoRepository {
  constructor(
    @InjectModel(PedidoSchema.name)
    private readonly pedidoModel: Model<PedidoDocument>,
  ) {}

  async crear(datos: Partial<PedidoSchema>) {
    return this.pedidoModel.create(datos);
  }

  async listar() {
    return this.pedidoModel.find().exec();
  }

  async buscarPorId(id: string) {
    const pedido = await this.pedidoModel.findById(id).exec();

    if (!pedido) {
      throw new NotFoundException('Pedido no encontrado');
    }

    return pedido;
  }

  async actualizar(id: string, datos: Partial<PedidoSchema>) {
    const pedido = await this.pedidoModel
      .findByIdAndUpdate(id, datos, { new: true, runValidators: true })
      .exec();

    if (!pedido) {
      throw new NotFoundException('Pedido no encontrado');
    }

    return pedido;
  }

  async eliminar(id: string) {
    const pedido = await this.pedidoModel.findByIdAndDelete(id).exec();

    if (!pedido) {
      throw new NotFoundException('Pedido no encontrado');
    }

    return { mensaje: 'Pedido eliminado correctamente' };
  }
}
