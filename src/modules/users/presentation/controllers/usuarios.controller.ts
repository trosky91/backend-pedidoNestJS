
import {
  Body,
  Controller,
  Post,
  Get,
  Param,
  Patch,
  Delete,
  UseGuards,
} from '@nestjs/common';

import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';

import { RegistrarUsuarioUseCase } from '../../application/use-cases/registrar-usuario.use-case.js';
import { IniciarSesionUseCase } from '../../application/use-cases/iniciar-sesion.use-case.js';

import { CrearUsuarioDto } from '../dto/crear-usuario.dto.js';
import { IniciarSesionDto } from '../dto/iniciar-sesion.dto.js';

import { UsuarioRepository } from '../../infrastructure/persistence/repositories/usuario.repository.js';
import { JwtAuthGuard } from '../../infrastructure/auth/jwt-auth.guard.js';
import { RolesGuard } from '../../infrastructure/auth/roles.guard.js';
import { Roles } from '../../infrastructure/auth/roles.decorator.js';
import { ActualizarUsuarioDto } from '../dto/actualizar-usuario.dto.js';

@ApiTags('Usuarios')
@Controller('usuarios')
export class UsuariosController {
  constructor(
    private readonly registrarUsuario: RegistrarUsuarioUseCase,
    private readonly iniciarSesion: IniciarSesionUseCase,
    private readonly usuarioRepository: UsuarioRepository,
  ) {}

  @Post('registro')
  @ApiOperation({ summary: 'Registrar un nuevo usuario' })
  @ApiBody({ type: CrearUsuarioDto })
  registrar(@Body() datos: CrearUsuarioDto) {
    return this.registrarUsuario.ejecutar(datos);
  }

  @Post('login')
  @ApiOperation({ summary: 'Iniciar sesión y obtener token JWT' })
  @ApiBody({ type: IniciarSesionDto })
  login(@Body() datos: IniciarSesionDto) {
    return this.iniciarSesion.ejecutar(datos.email, datos.password);
  }

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Consultar todos los usuarios (solo ADMIN)' })
  listar() {
    return this.usuarioRepository.listar();
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Consultar un usuario por ID (solo ADMIN)' })
  buscarPorId(@Param('id') id: string) {
    return this.usuarioRepository.buscarPorId(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Actualizar un usuario (solo ADMIN)' })
  actualizar(
    @Param('id') id: string,
    @Body() datos: ActualizarUsuarioDto,
  ) {
    return this.usuarioRepository.actualizar(id, datos);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Eliminar un usuario (solo ADMIN)' })
  eliminar(@Param('id') id: string) {
    return this.usuarioRepository.eliminar(id);
  }
}
