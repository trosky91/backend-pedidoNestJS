import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { PedidoRepository } from '../../infrastructure/persistence/repositories/pedido.repository.js';
import { PedidoSchema } from '../../infrastructure/persistence/schemas/pedido.schema.js';
import { CrearPedidoDto } from '../dto/crear-pedido.dto.js';
import { ApiBody } from '@nestjs/swagger';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../../users/infrastructure/auth/jwt-auth.guard.js';
import { RolesGuard } from '../../../users/infrastructure/auth/roles.guard.js';
import { Roles } from '../../../users/infrastructure/auth/roles.decorator.js';
import { ApiTags,ApiBearerAuth } from '@nestjs/swagger';


@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
@ApiTags('Pedidos')
@Controller('pedidos')
export class PedidosController {
  constructor(private readonly repository: PedidoRepository) {}



  @Post()
  crear(@Body() datos: CrearPedidoDto) {
    return this.repository.crear(datos);
  }

  @Get()
  listar() {
    return this.repository.listar();
  }

  @Get(':id')
  buscar(@Param('id') id: string) {
    return this.repository.buscarPorId(id);
  }

  @ApiBody({ type: CrearPedidoDto })
  @Patch(':id')
  actualizar(
    @Param('id') id: string,
    @Body() datos: Partial<CrearPedidoDto>,
  ) {
  return this.repository.actualizar(id, datos);
  }


  @Delete(':id')
  @Roles('ADMIN')
  eliminar(@Param('id') id: string) {
    return this.repository.eliminar(id);
  }
}
