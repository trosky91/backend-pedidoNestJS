import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { RolUsuario } from '../../../domain/entities/usuario.entity.js';

export type UsuarioDocument = HydratedDocument<UsuarioSchema>;

@Schema({ timestamps: true, collection: 'usuarios' })
export class UsuarioSchema {
  @Prop({ required: true, trim: true })
  nombre: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string;

  @Prop({ required: true, select: false })
  password: string;

  @Prop({
    required: true,
    enum: RolUsuario,
    default: RolUsuario.USER,
  })
  rol: RolUsuario;
}

export const UsuarioSchemaDefinition =
  SchemaFactory.createForClass(UsuarioSchema);