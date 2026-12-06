
import { ApiPropertyOptional } from '@nestjs/swagger';

export class ActualizarUsuarioDto {
  @ApiPropertyOptional({ example: 'Dairo Montiel Herrera' })
  nombre?: string;

  @ApiPropertyOptional({ example: 'dairo.actualizado@gmail.com' })
  email?: string;
}
