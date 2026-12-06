import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type PedidoDocument = HydratedDocument<PedidoSchema>;

@Schema({ timestamps: true, collection: 'pedidos' })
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
    required: true,
    enum: ['PENDIENTE', 'ENVIADO', 'ENTREGADO', 'CANCELADO'],
    default: 'PENDIENTE',
  })
  estado: string;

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
