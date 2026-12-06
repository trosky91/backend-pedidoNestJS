import { ApiProperty } from '@nestjs/swagger';

export class IniciarSesionDto {
  @ApiProperty({ example: 'admin@pedidos.com' })
  email: string;

  @ApiProperty({ example: 'Admin12345' })
  password: string;
}