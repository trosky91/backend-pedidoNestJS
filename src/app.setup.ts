import { INestApplication, ValidationPipe } from '@nestjs/common';

import { DomainExceptionFilter } from './common/filters/domain-exception.filter.js';

/**
 * Configuración compartida entre `main.ts` y los tests e2e, para que ambos
 * arranquen con el mismo prefijo, validación y manejo de errores.
 */
export function configureApp(app: INestApplication): void {
  app.setGlobalPrefix('api/v1');

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  app.useGlobalFilters(new DomainExceptionFilter());
}
