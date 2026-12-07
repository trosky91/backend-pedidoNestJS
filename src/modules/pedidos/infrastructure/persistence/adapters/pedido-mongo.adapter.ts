import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Pedido } from '../../../domain/entities/pedido.entity.js';
import { PedidoRepositoryPort } from '../../../domain/ports/out/pedido.repository.port.js';
import { PedidoPersistenceMapper } from '../mappers/pedido.persistence.mapper.js';
import { PedidoDocument, PedidoSchema } from '../schemas/pedido.schema.js';

@Injectable()
export class PedidoMongoAdapter implements PedidoRepositoryPort {
  constructor(
    @InjectModel(PedidoSchema.name)
    private readonly pedidoModel: Model<PedidoDocument>,
  ) {}

  async crear(pedido: Pedido): Promise<Pedido> {
    const documento = await this.pedidoModel.create(
      PedidoPersistenceMapper.toPersistence(pedido),
    );

    return PedidoPersistenceMapper.toDomain(documento);
  }

  async listar(): Promise<Pedido[]> {
    const documentos = await this.pedidoModel.find().sort({ fecha: -1 }).exec();

    return documentos.map((documento) =>
      PedidoPersistenceMapper.toDomain(documento),
    );
  }

  async buscarPorId(id: string): Promise<Pedido | null> {
    const documento = await this.pedidoModel.findById(id).exec();

    return documento ? PedidoPersistenceMapper.toDomain(documento) : null;
  }

  async actualizar(id: string, pedido: Pedido): Promise<Pedido | null> {
    const documento = await this.pedidoModel
      .findByIdAndUpdate(
        id,
        { $set: PedidoPersistenceMapper.toPersistence(pedido) },
        { returnDocument: 'after', runValidators: true },
      )
      .exec();

    return documento ? PedidoPersistenceMapper.toDomain(documento) : null;
  }

  async eliminar(id: string): Promise<boolean> {
    const resultado = await this.pedidoModel.findByIdAndDelete(id).exec();

    return resultado !== null;
  }
}
