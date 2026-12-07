import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

import { RolUsuario } from '../../../../../domain/constants/rol-usuario.js';

export class ActualizarUsuarioRequestDto {
  @ApiPropertyOptional({ example: 'Dairo Montiel Herrera' })
  @IsOptional()
  @IsString()
  @IsNotEmpty({ message: 'El nombre no puede estar vacío' })
  @MaxLength(120)
  nombre?: string;

  @ApiPropertyOptional({ example: 'dairo.actualizado@gmail.com' })
  @IsOptional()
  @IsEmail({}, { message: 'El correo electrónico no es válido' })
  @MaxLength(254)
  email?: string;

  @ApiPropertyOptional({ enum: RolUsuario, example: RolUsuario.USER })
  @IsOptional()
  @IsEnum(RolUsuario, { message: 'El rol debe ser ADMIN o USER' })
  rol?: RolUsuario;

  @ApiPropertyOptional({
    example: 'NuevaClave123',
    minLength: 8,
    description: 'Si se envía, se reemplaza la contraseña actual',
  })
  @IsOptional()
  @IsString()
  @MinLength(8, { message: 'La contraseña debe tener al menos 8 caracteres' })
  @MaxLength(72, {
    message: 'La contraseña no puede superar los 72 caracteres',
  })
  password?: string;
}
