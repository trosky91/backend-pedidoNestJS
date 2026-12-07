import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

import {
  RolUsuario,
  ROLES_USUARIO,
} from '../../../domain/constants/rol-usuario.js';
import {
  USUARIO_COLLECTION,
  USUARIO_INDEXES,
} from '../config/usuario-persistence.config.js';

export type UsuarioDocument = HydratedDocument<UsuarioSchema>;

@Schema({ timestamps: true, collection: USUARIO_COLLECTION })
export class UsuarioSchema {
  @Prop({ required: true, trim: true })
  nombre: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string;

  @Prop({ required: true, select: false })
  password: string;

  @Prop({
    type: String,
    required: true,
    enum: ROLES_USUARIO,
    default: RolUsuario.USER,
  })
  rol: RolUsuario;
}

export const UsuarioSchemaDefinition =
  SchemaFactory.createForClass(UsuarioSchema);

for (const campos of USUARIO_INDEXES) {
  UsuarioSchemaDefinition.index(campos);
}
