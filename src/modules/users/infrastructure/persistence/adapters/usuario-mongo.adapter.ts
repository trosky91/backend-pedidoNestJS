import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Usuario } from '../../../domain/entities/usuario.entity.js';
import { UsuarioYaExisteException } from '../../../domain/exceptions/usuario-ya-existe.exception.js';
import { UsuarioRepositoryPort } from '../../../domain/ports/out/usuario.repository.port.js';
import { UsuarioPersistenceMapper } from '../mappers/usuario.persistence.mapper.js';
import { UsuarioDocument, UsuarioSchema } from '../schemas/usuario.schema.js';

const esConflictoDeClave = (error: unknown): boolean =>
  typeof error === 'object' &&
  error !== null &&
  'code' in error &&
  error.code === 11000;

@Injectable()
export class UsuarioMongoAdapter implements UsuarioRepositoryPort {
  constructor(
    @InjectModel(UsuarioSchema.name)
    private readonly usuarioModel: Model<UsuarioDocument>,
  ) {}

  async crear(usuario: Usuario): Promise<Usuario> {
    try {
      const documento = await this.usuarioModel.create(
        UsuarioPersistenceMapper.toPersistence(usuario),
      );

      return UsuarioPersistenceMapper.toDomain(documento);
    } catch (error: unknown) {
      if (esConflictoDeClave(error)) {
        throw new UsuarioYaExisteException();
      }

      throw error;
    }
  }

  async listar(): Promise<Usuario[]> {
    const documentos = await this.usuarioModel
      .find()
      .sort({ createdAt: -1 })
      .exec();

    return documentos.map((documento) =>
      UsuarioPersistenceMapper.toDomain(documento),
    );
  }

  async buscarPorId(id: string): Promise<Usuario | null> {
    const documento = await this.usuarioModel.findById(id).exec();

    return documento ? UsuarioPersistenceMapper.toDomain(documento) : null;
  }

  async buscarPorEmail(
    email: string,
    incluirPassword = false,
  ): Promise<Usuario | null> {
    const consulta = this.usuarioModel.findOne({
      email: email.toLowerCase().trim(),
    });

    if (incluirPassword) {
      consulta.select('+password');
    }

    const documento = await consulta.exec();

    return documento ? UsuarioPersistenceMapper.toDomain(documento) : null;
  }

  async actualizar(id: string, usuario: Usuario): Promise<Usuario | null> {
    try {
      const documento = await this.usuarioModel
        .findByIdAndUpdate(
          id,
          { $set: UsuarioPersistenceMapper.toPersistence(usuario) },
          { returnDocument: 'after', runValidators: true },
        )
        .exec();

      return documento ? UsuarioPersistenceMapper.toDomain(documento) : null;
    } catch (error: unknown) {
      if (esConflictoDeClave(error)) {
        throw new UsuarioYaExisteException();
      }

      throw error;
    }
  }

  async eliminar(id: string): Promise<boolean> {
    const documento = await this.usuarioModel.findByIdAndDelete(id).exec();

    return documento !== null;
  }
}
