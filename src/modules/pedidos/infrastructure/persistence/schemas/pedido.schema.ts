import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

import {
  EstadoPedido,
  ESTADOS_PEDIDO,
} from '../../../domain/constants/estado-pedido.js';
import {
  PEDIDO_COLLECTION,
  PEDIDO_INDEXES,
} from '../config/pedido-persistence.config.js';

export type PedidoDocument = HydratedDocument<PedidoSchema>;

@Schema({ timestamps: true, collection: PEDIDO_COLLECTION })
export class PedidoSchema {
  @Prop({ required: true })
  fecha: Date;

  @Prop({ default: null, type: Date })
  fechaEnvio: Date | null;

  @Prop({ default: null, type: Date })
  fechaEntrega: Date | null;

  @Prop({ required: true, trim: true })
  cliente: string;

  @Prop({ required: true, trim: true })
  proveedor: string;

  @Prop({ required: true, min: 0 })
  valor: number;

  @Prop({
    type: String,
    required: true,
    enum: ESTADOS_PEDIDO,
    default: EstadoPedido.PENDIENTE,
  })
  estado: EstadoPedido;

  @Prop({ required: true })
  pais: string;

  @Prop({ required: true })
  departamento: string;

  @Prop({ required: true })
  ciudad: string;

  @Prop({ required: true })
  nomenclaturaVivienda: string;

  @Prop({ required: true, min: 0, default: 0 })
  propina: number;
}

export const PedidoSchemaDefinition =
  SchemaFactory.createForClass(PedidoSchema);

for (const campos of PEDIDO_INDEXES) {
  PedidoSchemaDefinition.index(campos);
}
