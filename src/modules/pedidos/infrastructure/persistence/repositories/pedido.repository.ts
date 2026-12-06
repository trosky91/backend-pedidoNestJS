import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Pedido } from '../../../domain/entities/pedido.entity.js';
import { PedidoRepositoryPort } from '../../../domain/ports/pedido.repository.port.js';

import {
  PedidoDocument,
  PedidoSchema,
} from '../schemas/pedido.schema.js';

import { PedidoPersistenceMapper } from '../mappers/pedido.persistence.mapper.js';

@Injectable()
export class PedidoRepository implements PedidoRepositoryPort {
  constructor(
    @InjectModel(PedidoSchema.name)
    private readonly pedidoModel: Model<PedidoDocument>,
  ) {}

  async crear(datos: Omit<Pedido, 'id'>): Promise<Pedido> {
    const documento = await this.pedidoModel.create(
      PedidoPersistenceMapper.toPersistence(datos),
    );

    return PedidoPersistenceMapper.toDomain(documento);
  }

  async listar(): Promise<Pedido[]> {
    const documentos = await this.pedidoModel.find().exec();

    return documentos.map((documento) =>
      PedidoPersistenceMapper.toDomain(documento),
    );
  }

  async buscarPorId(id: string): Promise<Pedido | null> {
    const documento = await this.pedidoModel.findById(id).exec();

    return documento
      ? PedidoPersistenceMapper.toDomain(documento)
      : null;
  }

  async actualizar(
    id: string,
    datos: Partial<Omit<Pedido, 'id'>>,
  ): Promise<Pedido | null> {
    const documento = await this.pedidoModel
      .findByIdAndUpdate(
        id,
        { $set: PedidoPersistenceMapper.toPersistence(datos) },
        { new: true, runValidators: true },
      )
      .exec();

    return documento
      ? PedidoPersistenceMapper.toDomain(documento)
      : null;
  }

  async eliminar(id: string): Promise<boolean> {
    const resultado = await this.pedidoModel
      .findByIdAndDelete(id)
      .exec();

    return resultado !== null;
  }
}