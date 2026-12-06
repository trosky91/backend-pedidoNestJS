import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UsuarioRepository } from './infrastructure/persistence/repositories/usuario.repository.js';
import {
  UsuarioSchema,
  UsuarioSchemaDefinition,
} from './infrastructure/persistence/schemas/usuario.schema.js';
import { RegistrarUsuarioUseCase } from './application/use-cases/registrar-usuario.use-case.js';
import { UsuariosController } from './presentation/controllers/usuarios.controller.js';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { IniciarSesionUseCase } from './application/use-cases/iniciar-sesion.use-case.js';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './infrastructure/auth/jwt.strategy.js';

@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt' }),
    ConfigModule,
    JwtModule.registerAsync({
        imports: [ConfigModule],
        inject: [ConfigService],
        useFactory: (configService: ConfigService) => ({
            secret: configService.get<string>('JWT_SECRET'),
            signOptions: {
                expiresIn: '1d',
            },
        }),
    }),
    MongooseModule.forFeature([
      {
        name: UsuarioSchema.name,
        schema: UsuarioSchemaDefinition,
      },
    ]),
  ],
  controllers: [UsuariosController],
  providers: [UsuarioRepository, RegistrarUsuarioUseCase,IniciarSesionUseCase, JwtStrategy],
  exports: [UsuarioRepository, RegistrarUsuarioUseCase],
})
export class UsersModule {}