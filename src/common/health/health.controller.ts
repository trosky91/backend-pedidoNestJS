import {
  Controller,
  Get,
  ServiceUnavailableException,
} from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import {
  ApiOkResponse,
  ApiOperation,
  ApiServiceUnavailableResponse,
  ApiTags,
} from '@nestjs/swagger';
import type { Connection } from 'mongoose';

@ApiTags('Salud')
@Controller('salud')
export class HealthController {
  constructor(
    @InjectConnection()
    private readonly connection: Connection,
  ) {}

  @Get()
  @ApiOperation({
    summary: 'Estado del servicio y de la conexión con MongoDB',
  })
  @ApiOkResponse({
    description: 'El servicio y la base de datos están disponibles',
  })
  @ApiServiceUnavailableResponse({
    description: 'La base de datos no está conectada',
  })
  verificar() {
    if (this.connection.readyState !== 1) {
      throw new ServiceUnavailableException(
        'La base de datos no está conectada',
      );
    }

    return {
      status: 'ok',
      mongo: 'conectado',
      timestamp: new Date().toISOString(),
    };
  }
}
