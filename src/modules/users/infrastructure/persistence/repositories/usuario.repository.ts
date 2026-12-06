import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  UsuarioDocument,
  UsuarioSchema,
} from '../schemas/usuario.schema.js';

@Injectable()
export class UsuarioRepository {
  constructor(
    @InjectModel(UsuarioSchema.name)
    private readonly usuarioModel: Model<UsuarioDocument>,
  ) {}

  async crear(datos: Partial<UsuarioSchema>) {
    try {
      return await this.usuarioModel.create(datos);
    } catch (error: unknown) {
        if (
          typeof error === 'object' &&
          error !== null &&
          'code' in error &&
          error.code === 11000
        ) {
          throw new ConflictException(
            'El correo electrónico ya está registrado',
          );
        }

        throw error;
      }
  }

  async listar() {
    return this.usuarioModel.find().exec();
  }

  async buscarPorId(id: string) {
    const usuario = await this.usuarioModel.findById(id).exec();

    if (!usuario) {
      throw new NotFoundException('Usuario no encontrado');
    }

    return usuario;
  }

  async buscarPorEmail(email: string, incluirPassword = false) {
    const consulta = this.usuarioModel.findOne({ email });

    if (incluirPassword) {
      consulta.select('+password');
    }

    return consulta.exec();
  }


  async actualizar(id: string, datos: Partial<UsuarioSchema>) {
    try {
      const usuario = await this.usuarioModel
        .findByIdAndUpdate(
          id,
          { $set: datos },
          {
            new: true,
            runValidators: true,
          },
        )
        .exec();

      if (!usuario) {
        throw new NotFoundException('Usuario no encontrado');
      }

      return usuario;
    } catch (error: unknown) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === 11000
      ) {
        throw new ConflictException(
          'El correo electrónico ya está registrado',
        );
      }

      throw error;
    }
  }

  async eliminar(id: string) {
    const usuario = await this.usuarioModel
      .findByIdAndDelete(id)
      .exec();

    if (!usuario) {
      throw new NotFoundException('Usuario no encontrado');
    }

    return {
      mensaje: 'Usuario eliminado correctamente',
      id: usuario._id,
    };
  }

}