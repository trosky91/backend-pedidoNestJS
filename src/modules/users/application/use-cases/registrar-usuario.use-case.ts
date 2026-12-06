import { Injectable, ConflictException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { UsuarioRepository } from '../../infrastructure/persistence/repositories/usuario.repository.js';
import { CrearUsuarioDto } from '../../presentation/dto/crear-usuario.dto.js';
import { RolUsuario } from '../../domain/entities/usuario.entity.js';

@Injectable()
export class RegistrarUsuarioUseCase {
  constructor(private readonly usuarioRepository: UsuarioRepository) {}

  async ejecutar(datos: CrearUsuarioDto) {
    const email = datos.email.toLowerCase().trim();

    const existente = await this.usuarioRepository.buscarPorEmail(email);

    if (existente) {
      throw new ConflictException('El correo ya está registrado');
    }

    const passwordHash = await bcrypt.hash(datos.password, 10);

    const usuario = await this.usuarioRepository.crear({
      nombre: datos.nombre,
      email,
      password: passwordHash,
      rol: RolUsuario.USER,
    });

    return {
      id: usuario._id,
      nombre: usuario.nombre,
      email: usuario.email,
      rol: usuario.rol,
    };
  }
}