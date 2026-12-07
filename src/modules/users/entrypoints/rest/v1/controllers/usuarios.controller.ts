import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Inject,
  NotFoundException,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiBody,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiForbiddenResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';

import { ParseObjectIdPipe } from '../../../../../../common/pipes/parse-object-id.pipe.js';
import { ACTUALIZAR_USUARIO_USE_CASE } from '../../../../application/ports/in/actualizar-usuario.use-case.js';
import { BUSCAR_USUARIO_USE_CASE } from '../../../../application/ports/in/buscar-usuario.use-case.js';
import { ELIMINAR_USUARIO_USE_CASE } from '../../../../application/ports/in/eliminar-usuario.use-case.js';
import { INICIAR_SESION_USE_CASE } from '../../../../application/ports/in/iniciar-sesion.use-case.js';
import { LISTAR_USUARIOS_USE_CASE } from '../../../../application/ports/in/listar-usuarios.use-case.js';
import { REGISTRAR_USUARIO_USE_CASE } from '../../../../application/ports/in/registrar-usuario.use-case.js';
import type { ActualizarUsuarioUseCase } from '../../../../application/ports/in/actualizar-usuario.use-case.js';
import type { BuscarUsuarioUseCase } from '../../../../application/ports/in/buscar-usuario.use-case.js';
import type { EliminarUsuarioUseCase } from '../../../../application/ports/in/eliminar-usuario.use-case.js';
import type { IniciarSesionUseCase } from '../../../../application/ports/in/iniciar-sesion.use-case.js';
import type { ListarUsuariosUseCase } from '../../../../application/ports/in/listar-usuarios.use-case.js';
import type { RegistrarUsuarioUseCase } from '../../../../application/ports/in/registrar-usuario.use-case.js';
import { JwtAuthGuard } from '../../../../infrastructure/auth/jwt-auth.guard.js';
import { Roles } from '../../../../infrastructure/auth/roles.decorator.js';
import { RolesGuard } from '../../../../infrastructure/auth/roles.guard.js';
import { ActualizarUsuarioRequestDto } from '../dtos/request/actualizar-usuario.request.dto.js';
import { IniciarSesionRequestDto } from '../dtos/request/iniciar-sesion.request.dto.js';
import { RegistrarUsuarioRequestDto } from '../dtos/request/registrar-usuario.request.dto.js';
import { LoginResponseDto } from '../dtos/response/login.response.dto.js';
import { UsuarioResponseDto } from '../dtos/response/usuario.response.dto.js';
import { UsuarioRequestMapper } from '../mappers/usuario-request.mapper.js';
import { UsuarioResponseMapper } from '../mappers/usuario-response.mapper.js';

@ApiTags('Usuarios')
@Controller('usuarios')
export class UsuariosController {
  constructor(
    @Inject(REGISTRAR_USUARIO_USE_CASE)
    private readonly registrarUsuario: RegistrarUsuarioUseCase,
    @Inject(INICIAR_SESION_USE_CASE)
    private readonly iniciarSesion: IniciarSesionUseCase,
    @Inject(LISTAR_USUARIOS_USE_CASE)
    private readonly listarUsuarios: ListarUsuariosUseCase,
    @Inject(BUSCAR_USUARIO_USE_CASE)
    private readonly buscarUsuario: BuscarUsuarioUseCase,
    @Inject(ACTUALIZAR_USUARIO_USE_CASE)
    private readonly actualizarUsuario: ActualizarUsuarioUseCase,
    @Inject(ELIMINAR_USUARIO_USE_CASE)
    private readonly eliminarUsuario: EliminarUsuarioUseCase,
  ) {}

  @Post('registro')
  @ApiOperation({ summary: 'Registrar un nuevo usuario' })
  @ApiBody({ type: RegistrarUsuarioRequestDto })
  @ApiCreatedResponse({ type: UsuarioResponseDto })
  @ApiBadRequestResponse({ description: 'Datos de registro inválidos' })
  @ApiConflictResponse({ description: 'El correo ya está registrado' })
  async registrar(
    @Body() dto: RegistrarUsuarioRequestDto,
  ): Promise<UsuarioResponseDto> {
    const usuario = await this.registrarUsuario.execute(
      UsuarioRequestMapper.toRegistrarCommand(dto),
    );

    return UsuarioResponseMapper.toResponse(usuario);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Iniciar sesión y obtener un token JWT' })
  @ApiBody({ type: IniciarSesionRequestDto })
  @ApiOkResponse({ type: LoginResponseDto })
  @ApiUnauthorizedResponse({ description: 'Credenciales incorrectas' })
  async login(@Body() dto: IniciarSesionRequestDto): Promise<LoginResponseDto> {
    const { accessToken, usuario } = await this.iniciarSesion.execute(
      UsuarioRequestMapper.toIniciarSesionCommand(dto),
    );

    return UsuarioResponseMapper.toLoginResponse(accessToken, usuario);
  }

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Listar todos los usuarios (solo ADMIN)' })
  @ApiOkResponse({ type: UsuarioResponseDto, isArray: true })
  @ApiUnauthorizedResponse({ description: 'Token ausente o inválido' })
  @ApiForbiddenResponse({ description: 'El usuario no tiene rol ADMIN' })
  async listar(): Promise<UsuarioResponseDto[]> {
    const usuarios = await this.listarUsuarios.execute(
      UsuarioRequestMapper.toListarQuery(),
    );

    return UsuarioResponseMapper.toResponseList(usuarios);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Buscar un usuario por su identificador (ADMIN)' })
  @ApiOkResponse({ type: UsuarioResponseDto })
  @ApiNotFoundResponse({ description: 'Usuario no encontrado' })
  @ApiUnauthorizedResponse({ description: 'Token ausente o inválido' })
  async buscar(
    @Param('id', ParseObjectIdPipe) id: string,
  ): Promise<UsuarioResponseDto> {
    const usuario = await this.buscarUsuario.execute(
      UsuarioRequestMapper.toBuscarQuery(id),
    );

    if (!usuario) {
      throw new NotFoundException('Usuario no encontrado');
    }

    return UsuarioResponseMapper.toResponse(usuario);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Actualizar un usuario (solo ADMIN)' })
  @ApiBody({ type: ActualizarUsuarioRequestDto })
  @ApiOkResponse({ type: UsuarioResponseDto })
  @ApiBadRequestResponse({ description: 'Datos inválidos' })
  @ApiConflictResponse({ description: 'El correo ya está registrado' })
  @ApiNotFoundResponse({ description: 'Usuario no encontrado' })
  @ApiUnauthorizedResponse({ description: 'Token ausente o inválido' })
  async actualizar(
    @Param('id', ParseObjectIdPipe) id: string,
    @Body() dto: ActualizarUsuarioRequestDto,
  ): Promise<UsuarioResponseDto> {
    const usuario = await this.actualizarUsuario.execute(
      UsuarioRequestMapper.toActualizarCommand(id, dto),
    );

    if (!usuario) {
      throw new NotFoundException('Usuario no encontrado');
    }

    return UsuarioResponseMapper.toResponse(usuario);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Eliminar un usuario (solo ADMIN)' })
  @ApiOkResponse({ description: 'Usuario eliminado correctamente' })
  @ApiNotFoundResponse({ description: 'Usuario no encontrado' })
  @ApiUnauthorizedResponse({ description: 'Token ausente o inválido' })
  @ApiForbiddenResponse({ description: 'El usuario no tiene rol ADMIN' })
  async eliminar(@Param('id', ParseObjectIdPipe) id: string) {
    const eliminado = await this.eliminarUsuario.execute(
      UsuarioRequestMapper.toEliminarCommand(id),
    );

    if (!eliminado) {
      throw new NotFoundException('Usuario no encontrado');
    }

    return { mensaje: 'Usuario eliminado correctamente', id };
  }
}
