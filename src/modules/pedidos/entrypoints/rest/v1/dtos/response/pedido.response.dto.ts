import { ApiProperty } from '@nestjs/swagger';

import { EstadoPedido } from '../../../../../domain/constants/estado-pedido.js';

export class PedidoResponseDto {
  @ApiProperty({ example: '675f1b2c3d4e5f6a7b8c9d0e' })
  id: string;

  @ApiProperty({ type: String, format: 'date-time' })
  fecha: Date;

  @ApiProperty({
    type: String,
    format: 'date-time',
    nullable: true,
    example: null,
  })
  fechaEnvio: Date | null;

  @ApiProperty({
    type: String,
    format: 'date-time',
    nullable: true,
    example: null,
  })
  fechaEntrega: Date | null;

  @ApiProperty({ example: 'Cliente de prueba' })
  cliente: string;

  @ApiProperty({ example: 'Proveedor de prueba' })
  proveedor: string;

  @ApiProperty({ example: 150000 })
  valor: number;

  @ApiProperty({ enum: EstadoPedido, example: EstadoPedido.PENDIENTE })
  estado: EstadoPedido;

  @ApiProperty({ example: 'Colombia' })
  pais: string;

  @ApiProperty({ example: 'Bolívar' })
  departamento: string;

  @ApiProperty({ example: 'Cartagena' })
  ciudad: string;

  @ApiProperty({ example: 'Calle 30 # 20-15' })
  nomenclaturaVivienda: string;

  @ApiProperty({ example: 10000 })
  propina: number;
}
