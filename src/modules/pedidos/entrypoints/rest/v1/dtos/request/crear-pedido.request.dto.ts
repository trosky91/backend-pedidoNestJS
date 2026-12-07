import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  IsDate,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

import { EstadoPedido } from '../../../../../domain/constants/estado-pedido.js';

const recortar = ({ value }: { value: unknown }): unknown =>
  typeof value === 'string' ? value.trim() : value;

export class CrearPedidoRequestDto {
  @ApiProperty({
    example: '2026-12-05T10:00:00.000Z',
    type: String,
    format: 'date-time',
  })
  @Type(() => Date)
  @IsDate({ message: 'La fecha debe ser una fecha válida' })
  fecha: Date;

  @ApiPropertyOptional({
    example: null,
    nullable: true,
    type: String,
    format: 'date-time',
  })
  @IsOptional()
  @Type(() => Date)
  @IsDate({ message: 'La fecha de envío debe ser una fecha válida' })
  fechaEnvio?: Date | null;

  @ApiPropertyOptional({
    example: null,
    nullable: true,
    type: String,
    format: 'date-time',
  })
  @IsOptional()
  @Type(() => Date)
  @IsDate({ message: 'La fecha de entrega debe ser una fecha válida' })
  fechaEntrega?: Date | null;

  @ApiProperty({ example: 'Cliente de prueba' })
  @Transform(recortar)
  @IsString()
  @IsNotEmpty({ message: 'El cliente es obligatorio' })
  @MaxLength(150)
  cliente: string;

  @ApiProperty({ example: 'Proveedor de prueba' })
  @Transform(recortar)
  @IsString()
  @IsNotEmpty({ message: 'El proveedor es obligatorio' })
  @MaxLength(150)
  proveedor: string;

  @ApiProperty({ example: 150000 })
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0, { message: 'El valor no puede ser negativo' })
  valor: number;

  @ApiPropertyOptional({
    enum: EstadoPedido,
    default: EstadoPedido.PENDIENTE,
  })
  @IsOptional()
  @IsEnum(EstadoPedido, {
    message: 'El estado debe ser PENDIENTE, ENVIADO, ENTREGADO o CANCELADO',
  })
  estado?: EstadoPedido;

  @ApiProperty({ example: 'Colombia' })
  @Transform(recortar)
  @IsString()
  @IsNotEmpty({ message: 'El país es obligatorio' })
  @MaxLength(100)
  pais: string;

  @ApiProperty({ example: 'Bolívar' })
  @Transform(recortar)
  @IsString()
  @IsNotEmpty({ message: 'El departamento es obligatorio' })
  @MaxLength(100)
  departamento: string;

  @ApiProperty({ example: 'Cartagena' })
  @Transform(recortar)
  @IsString()
  @IsNotEmpty({ message: 'La ciudad es obligatoria' })
  @MaxLength(100)
  ciudad: string;

  @ApiProperty({ example: 'Calle 30 # 20-15' })
  @Transform(recortar)
  @IsString()
  @IsNotEmpty({ message: 'La nomenclatura es obligatoria' })
  @MaxLength(200)
  nomenclaturaVivienda: string;

  @ApiPropertyOptional({ example: 10000, default: 0 })
  @IsOptional()
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0, { message: 'La propina no puede ser negativa' })
  propina?: number;
}
