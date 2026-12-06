import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CrearPedidoDto {
  @ApiProperty({ example: '2026-12-05T10:00:00.000Z' })
  fecha: Date;

  @ApiPropertyOptional({ example: null, nullable: true })
  fechaEnvio?: Date | null;

  @ApiPropertyOptional({ example: null, nullable: true })
  fechaEntrega?: Date | null;

  @ApiProperty({ example: 'Cliente de prueba' })
  cliente: string;

  @ApiProperty({ example: 'Proveedor de prueba' })
  proveedor: string;

  @ApiProperty({ example: 150000 })
  valor: number;

  @ApiProperty({ example: 'PENDIENTE' })
  estado: string;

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
