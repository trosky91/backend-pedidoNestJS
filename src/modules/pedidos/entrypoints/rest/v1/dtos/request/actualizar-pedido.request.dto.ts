import { PartialType } from '@nestjs/swagger';

import { CrearPedidoRequestDto } from './crear-pedido.request.dto.js';

export class ActualizarPedidoRequestDto extends PartialType(
  CrearPedidoRequestDto,
) {}
