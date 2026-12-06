import { ApiProperty } from '@nestjs/swagger';

export class CrearUsuarioDto {
  @ApiProperty({ example: 'Dairo Montiel' })
  nombre: string;

  @ApiProperty({ example: 'dairo@gmail.com' })
  email: string;

  @ApiProperty({ example: 'ClaveSegura123' })
  password: string;
}