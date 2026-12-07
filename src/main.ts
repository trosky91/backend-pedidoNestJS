import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

import { AppModule } from './app.module.js';
import { configureApp } from './app.setup.js';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  configureApp(app);
  app.enableShutdownHooks();

  const swaggerConfig = new DocumentBuilder()
    .setTitle('Backend de Gestión de Pedidos')
    .setDescription(
      'API REST v1 con arquitectura hexagonal, NestJS y MongoDB. ' +
        'Registra un usuario en POST /api/v1/usuarios/registro, inicia sesión en ' +
        'POST /api/v1/usuarios/login y usa el botón Authorize con el token JWT.',
    )
    .setVersion('1.0.0')
    .addBearerAuth()
    .addTag('Usuarios', 'Registro, login y CRUD de usuarios')
    .addTag('Pedidos', 'CRUD de pedidos')
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);

  SwaggerModule.setup('api/docs', app, document, {
    swaggerOptions: { persistAuthorization: true },
  });

  const port = process.env.PORT ?? 3000;

  await app.listen(port,  '0.0.0.0');

  console.log(`Servidor ejecutándose en http://localhost:${port}/api/v1`);
  console.log(`Swagger disponible en http://localhost:${port}/api/docs`);
  console.log(`Salud disponible en http://localhost:${port}/api/v1/salud`);
}

void bootstrap();
