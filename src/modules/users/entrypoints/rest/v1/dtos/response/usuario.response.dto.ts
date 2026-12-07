import { ApiProperty } from '@nestjs/swagger';

import { RolUsuario } from '../../../../../domain/constants/rol-usuario.js';

export class UsuarioResponseDto {
  @ApiProperty({ example: '675f1b2c3d4e5f6a7b8c9d0e' })
  id: string;

  @ApiProperty({ example: 'Dairo Montiel' })
  nombre: string;

  @ApiProperty({ example: 'dairo@gmail.com' })
  email: string;

  @ApiProperty({ enum: RolUsuario, example: RolUsuario.USER })
  rol: RolUsuario;
}
