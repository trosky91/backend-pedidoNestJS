import {
  Body,
  Controller,
  Delete,
  Get,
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
  ApiCreatedResponse,
  ApiForbiddenResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';

import { ParseObjectIdPipe } from '../../../../../../common/pipes/parse-object-id.pipe.js';
import { JwtAuthGuard } from '../../../../../users/infrastructure/auth/jwt-auth.guard.js';
import { RolesGuard } from '../../../../../users/infrastructure/auth/roles.guard.js';
import { Roles } from '../../../../../users/infrastructure/auth/roles.decorator.js';
import { ACTUALIZAR_PEDIDO_USE_CASE } from '../../../../application/ports/in/actualizar-pedido.use-case.js';
import { BUSCAR_PEDIDO_POR_ID_USE_CASE } from '../../../../application/ports/in/buscar-pedido-por-id.use-case.js';
import { CREAR_PEDIDO_USE_CASE } from '../../../../application/ports/in/crear-pedido.use-case.js';
import { ELIMINAR_PEDIDO_USE_CASE } from '../../../../application/ports/in/eliminar-pedido.use-case.js';
import { LISTAR_PEDIDOS_USE_CASE } from '../../../../application/ports/in/listar-pedidos.use-case.js';
import type { ActualizarPedidoUseCase } from '../../../../application/ports/in/actualizar-pedido.use-case.js';
import type { BuscarPedidoPorIdUseCase } from '../../../../application/ports/in/buscar-pedido-por-id.use-case.js';
import type { CrearPedidoUseCase } from '../../../../application/ports/in/crear-pedido.use-case.js';
import type { EliminarPedidoUseCase } from '../../../../application/ports/in/eliminar-pedido.use-case.js';
import type { ListarPedidosUseCase } from '../../../../application/ports/in/listar-pedidos.use-case.js';
import { ActualizarPedidoRequestDto } from '../dtos/request/actualizar-pedido.request.dto.js';
import { CrearPedidoRequestDto } from '../dtos/request/crear-pedido.request.dto.js';
import { PedidoResponseDto } from '../dtos/response/pedido.response.dto.js';
import { PedidoRequestMapper } from '../mappers/pedido-request.mapper.js';
import { PedidoResponseMapper } from '../mappers/pedido-response.mapper.js';

@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
@ApiTags('Pedidos')
@Controller('pedidos')
export class PedidosController {
  constructor(
    @Inject(CREAR_PEDIDO_USE_CASE)
    private readonly crearPedido: CrearPedidoUseCase,
    @Inject(LISTAR_PEDIDOS_USE_CASE)
    private readonly listarPedidos: ListarPedidosUseCase,
    @Inject(BUSCAR_PEDIDO_POR_ID_USE_CASE)
    private readonly buscarPedido: BuscarPedidoPorIdUseCase,
    @Inject(ACTUALIZAR_PEDIDO_USE_CASE)
    private readonly actualizarPedido: ActualizarPedidoUseCase,
    @Inject(ELIMINAR_PEDIDO_USE_CASE)
    private readonly eliminarPedido: EliminarPedidoUseCase,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Crear un pedido' })
  @ApiBody({ type: CrearPedidoRequestDto })
  @ApiCreatedResponse({ type: PedidoResponseDto })
  @ApiBadRequestResponse({ description: 'Datos del pedido inválidos' })
  @ApiUnauthorizedResponse({ description: 'Token ausente o inválido' })
  async crear(@Body() dto: CrearPedidoRequestDto): Promise<PedidoResponseDto> {
    const pedido = await this.crearPedido.execute(
      PedidoRequestMapper.toCrearCommand(dto),
    );

    return PedidoResponseMapper.toResponse(pedido);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los pedidos' })
  @ApiOkResponse({ type: PedidoResponseDto, isArray: true })
  @ApiUnauthorizedResponse({ description: 'Token ausente o inválido' })
  async listar(): Promise<PedidoResponseDto[]> {
    const pedidos = await this.listarPedidos.execute(
      PedidoRequestMapper.toListarQuery(),
    );

    return PedidoResponseMapper.toResponseList(pedidos);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar un pedido por su identificador' })
  @ApiOkResponse({ type: PedidoResponseDto })
  @ApiNotFoundResponse({ description: 'Pedido no encontrado' })
  @ApiUnauthorizedResponse({ description: 'Token ausente o inválido' })
  async buscar(
    @Param('id', ParseObjectIdPipe) id: string,
  ): Promise<PedidoResponseDto> {
    const pedido = await this.buscarPedido.execute(
      PedidoRequestMapper.toBuscarQuery(id),
    );

    if (!pedido) {
      throw new NotFoundException('Pedido no encontrado');
    }

    return PedidoResponseMapper.toResponse(pedido);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un pedido' })
  @ApiBody({ type: ActualizarPedidoRequestDto })
  @ApiOkResponse({ type: PedidoResponseDto })
  @ApiBadRequestResponse({
    description: 'Datos o transición de estado inválidos',
  })
  @ApiNotFoundResponse({ description: 'Pedido no encontrado' })
  @ApiUnauthorizedResponse({ description: 'Token ausente o inválido' })
  async actualizar(
    @Param('id', ParseObjectIdPipe) id: string,
    @Body() dto: ActualizarPedidoRequestDto,
  ): Promise<PedidoResponseDto> {
    const pedido = await this.actualizarPedido.execute(
      PedidoRequestMapper.toActualizarCommand(id, dto),
    );

    if (!pedido) {
      throw new NotFoundException('Pedido no encontrado');
    }

    return PedidoResponseMapper.toResponse(pedido);
  }

  @Delete(':id')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Eliminar un pedido (solo ADMIN)' })
  @ApiOkResponse({ description: 'Pedido eliminado correctamente' })
  @ApiForbiddenResponse({ description: 'El usuario no tiene rol ADMIN' })
  @ApiNotFoundResponse({ description: 'Pedido no encontrado' })
  @ApiUnauthorizedResponse({ description: 'Token ausente o inválido' })
  async eliminar(@Param('id', ParseObjectIdPipe) id: string) {
    const eliminado = await this.eliminarPedido.execute(
      PedidoRequestMapper.toEliminarCommand(id),
    );

    if (!eliminado) {
      throw new NotFoundException('Pedido no encontrado');
    }

    return { mensaje: 'Pedido eliminado correctamente' };
  }
}
