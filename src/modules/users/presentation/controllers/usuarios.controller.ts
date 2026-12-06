import { Body, Controller, Post } from '@nestjs/common';
import { ApiBody, ApiOperation, ApiTags } from '@nestjs/swagger';

import { RegistrarUsuarioUseCase } from '../../application/use-cases/registrar-usuario.use-case.js';
import { IniciarSesionUseCase } from '../../application/use-cases/iniciar-sesion.use-case.js';

import { CrearUsuarioDto } from '../dto/crear-usuario.dto.js';
import { IniciarSesionDto } from '../dto/iniciar-sesion.dto.js';

@ApiTags('Usuarios')
@Controller('usuarios')
export class UsuariosController {
  constructor(
    private readonly registrarUsuario: RegistrarUsuarioUseCase,
    private readonly iniciarSesion: IniciarSesionUseCase,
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
}