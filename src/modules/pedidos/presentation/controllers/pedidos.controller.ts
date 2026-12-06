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

import { ApiBearerAuth, ApiBody, ApiTags } from '@nestjs/swagger';


import { CrearPedidoDto } from '../dto/crear-pedido.dto.js';

import { JwtAuthGuard } from '../../../users/infrastructure/auth/jwt-auth.guard.js';
import { RolesGuard } from '../../../users/infrastructure/auth/roles.guard.js';
import { Roles } from '../../../users/infrastructure/auth/roles.decorator.js';
import { ListarPedidosUseCase } from '../../application/use-cases/listar-pedidos.use-case.js';
import { CrearPedidoUseCase } from '../../application/use-cases/crear-pedido.use-case.js';
import { BuscarPedidoPorIdUseCase } from '../../application/use-cases/buscar-pedido-por-id.use-case.js';
import { ActualizarPedidoUseCase } from '../../application/use-cases/actualizar-pedido.use-case.js';
import { EliminarPedidoUseCase } from '../../application/use-cases/eliminar-pedido.use-case.js';

@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
@ApiTags('Pedidos')
@Controller('pedidos')
export class PedidosController {
  constructor(
    private readonly listarPedidosUseCase: ListarPedidosUseCase,
    private readonly crearPedidoUseCase: CrearPedidoUseCase,
    private readonly buscarPedidoPorIdUseCase: BuscarPedidoPorIdUseCase,
    private readonly actualizarPedidoUseCase: ActualizarPedidoUseCase,
    private readonly eliminarPedidoUseCase: EliminarPedidoUseCase,
  ) {}

  @Post()
  crear(@Body() datos: CrearPedidoDto) {
    return this.crearPedidoUseCase.execute(datos);
  }

  @Get()
  listar() {
    return this.listarPedidosUseCase.execute();
  }

  @Get(':id')
  async buscar(@Param('id') id: string) {
  const pedido = await this.buscarPedidoPorIdUseCase.execute(id);

  if (!pedido) {
    throw new NotFoundException('Pedido no encontrado');
  }

  return pedido;
}

  @ApiBody({ type: CrearPedidoDto })
  @Patch(':id')
  async actualizar(
  @Param('id') id: string,
  @Body() datos: Partial<CrearPedidoDto>,
) {
  const pedido = await this.actualizarPedidoUseCase.execute(id, datos);

  if (!pedido) {
    throw new NotFoundException('Pedido no encontrado');
  }

  return pedido;
}

@Delete(':id')
@Roles('ADMIN')
async eliminar(@Param('id') id: string) {
  const eliminado = await this.eliminarPedidoUseCase.execute(id);

  if (!eliminado) {
    throw new NotFoundException('Pedido no encontrado');
  }

  return { mensaje: 'Pedido eliminado correctamente' };
}
}