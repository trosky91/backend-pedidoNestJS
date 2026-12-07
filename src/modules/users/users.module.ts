import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import type { JwtSignOptions } from '@nestjs/jwt';
import { MongooseModule } from '@nestjs/mongoose';
import { PassportModule } from '@nestjs/passport';

import { ACTUALIZAR_USUARIO_USE_CASE } from './application/ports/in/actualizar-usuario.use-case.js';
import { BUSCAR_USUARIO_USE_CASE } from './application/ports/in/buscar-usuario.use-case.js';
import { ELIMINAR_USUARIO_USE_CASE } from './application/ports/in/eliminar-usuario.use-case.js';
import { INICIAR_SESION_USE_CASE } from './application/ports/in/iniciar-sesion.use-case.js';
import { LISTAR_USUARIOS_USE_CASE } from './application/ports/in/listar-usuarios.use-case.js';
import { REGISTRAR_USUARIO_USE_CASE } from './application/ports/in/registrar-usuario.use-case.js';
import { ActualizarUsuarioService } from './application/services/actualizar-usuario.service.js';
import { BuscarUsuarioService } from './application/services/buscar-usuario.service.js';
import { EliminarUsuarioService } from './application/services/eliminar-usuario.service.js';
import { IniciarSesionService } from './application/services/iniciar-sesion.service.js';
import { ListarUsuariosService } from './application/services/listar-usuarios.service.js';
import { RegistrarUsuarioService } from './application/services/registrar-usuario.service.js';
import { PASSWORD_HASHER } from './domain/ports/out/password-hasher.port.js';
import { TOKEN_GENERATOR } from './domain/ports/out/token-generator.port.js';
import { USUARIO_REPOSITORY } from './domain/ports/out/usuario.repository.port.js';
import { BcryptPasswordHasherAdapter } from './infrastructure/auth/bcrypt-password-hasher.adapter.js';
import { JwtAuthGuard } from './infrastructure/auth/jwt-auth.guard.js';
import { JwtTokenAdapter } from './infrastructure/auth/jwt-token.adapter.js';
import { JwtStrategy } from './infrastructure/auth/jwt.strategy.js';
import { RolesGuard } from './infrastructure/auth/roles.guard.js';
import { UsuarioMongoAdapter } from './infrastructure/persistence/adapters/usuario-mongo.adapter.js';
import {
  UsuarioSchema,
  UsuarioSchemaDefinition,
} from './infrastructure/persistence/schemas/usuario.schema.js';
import { UsuariosController } from './entrypoints/rest/v1/controllers/usuarios.controller.js';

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
          expiresIn: (configService.get<string>('JWT_EXPIRES_IN') ??
            '1d') as JwtSignOptions['expiresIn'],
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
  providers: [
    { provide: USUARIO_REPOSITORY, useClass: UsuarioMongoAdapter },
    { provide: PASSWORD_HASHER, useClass: BcryptPasswordHasherAdapter },
    { provide: TOKEN_GENERATOR, useClass: JwtTokenAdapter },
    { provide: REGISTRAR_USUARIO_USE_CASE, useClass: RegistrarUsuarioService },
    { provide: INICIAR_SESION_USE_CASE, useClass: IniciarSesionService },
    { provide: LISTAR_USUARIOS_USE_CASE, useClass: ListarUsuariosService },
    { provide: BUSCAR_USUARIO_USE_CASE, useClass: BuscarUsuarioService },
    {
      provide: ACTUALIZAR_USUARIO_USE_CASE,
      useClass: ActualizarUsuarioService,
    },
    { provide: ELIMINAR_USUARIO_USE_CASE, useClass: EliminarUsuarioService },
    JwtStrategy,
    JwtAuthGuard,
    RolesGuard,
  ],
  exports: [USUARIO_REPOSITORY, JwtAuthGuard, RolesGuard],
})
export class UsersModule {}
