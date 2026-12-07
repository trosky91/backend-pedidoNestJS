# Backend de Gestión de Pedidos

API REST desarrollada con NestJS, MongoDB y arquitectura hexagonal para la
gestión de **usuarios** y **pedidos**. Incluye autenticación con JWT, roles
`ADMIN`/`USER`, contraseñas cifradas con bcrypt y validación de reglas de
negocio en el dominio.

## Tecnologías

- NestJS 12 (ESM, TypeScript)
- MongoDB con Mongoose
- JWT con Passport
- bcrypt para contraseñas
- class-validator / class-transformer para validar la entrada
- Swagger / OpenAPI para documentar la API
- Vitest y Supertest para las pruebas

## Arquitectura

Cada módulo (`usuarios` y `pedidos`) sigue la misma estructura:

```text
src/modules/<modulo>/
├── domain/                     # No depende de Nest, HTTP ni Mongoose
│   ├── constants/              # Enums y reglas del caso
│   ├── entities/               # Modelos con reglas de negocio
│   ├── exceptions/             # Excepciones de dominio
│   ├── value-objects/          # Email, Dinero
│   └── ports/out/              # Puertos de salida
├── application/                # Casos de uso
│   ├── commands/               # Operaciones de escritura
│   ├── queries/                # Operaciones de lectura
│   ├── mappers/                # DTO de aplicación -> dominio
│   ├── ports/in/               # XUseCase
│   └── services/               # XService
├── infrastructure/             # Adaptadores de salida
│   ├── auth/                   # bcrypt, JWT, guards y roles
│   └── persistence/
│       ├── adapters/           # XAdapter que implementa el puerto
│       ├── config/             # Colección e índices
│       ├── dtos/               # Contratos de persistencia
│       ├── mappers/            # Entidad <-> documento
│       └── schemas/            # Esquemas Mongoose
└── entrypoints/rest/v1/        # Puntos de entrada REST
    ├── controllers/
    ├── dtos/request/
    ├── dtos/response/
    └── mappers/                # HTTP <-> aplicación
```

El flujo de una petición es:

```text
Controller -> Mapper -> XUseCase (XService) -> Entidad / Puerto de salida -> Adaptador -> MongoDB
```

Las reglas del caso viven en el dominio. Por ejemplo, un pedido solo puede pasar
de `PENDIENTE` a `ENVIADO` o `CANCELADO`, y de `ENVIADO` a `ENTREGADO` o
`CANCELADO`; los estados `ENTREGADO` y `CANCELADO` son finales.

## Endpoints

Todas las rutas están versionadas bajo `/api/v1`.

### Usuarios

| Método | Ruta                       | Permiso | Descripción                          |
| ------ | -------------------------- | ------- | ------------------------------------ |
| POST   | `/usuarios/registro`       | Público | Registra un usuario con rol `USER`    |
| POST   | `/usuarios/login`          | Público | Devuelve el JWT y los datos del usuario |
| GET    | `/usuarios`                | ADMIN   | Lista todos los usuarios             |
| GET    | `/usuarios/:id`            | ADMIN   | Consulta un usuario por ID           |
| PATCH  | `/usuarios/:id`            | ADMIN   | Actualiza nombre, correo, rol o clave |
| DELETE | `/usuarios/:id`            | ADMIN   | Elimina un usuario                   |

### Pedidos

| Método | Ruta                | Permiso | Descripción                           |
| ------ | ------------------- | ------- | ------------------------------------- |
| POST   | `/pedidos`          | USER    | Crea un pedido                        |
| GET    | `/pedidos`          | USER    | Lista los pedidos                     |
| GET    | `/pedidos/:id`      | USER    | Consulta un pedido por ID             |
| PATCH  | `/pedidos/:id`      | USER    | Actualiza un pedido                   |
| DELETE | `/pedidos/:id`      | ADMIN   | Elimina un pedido                     |

Las rutas protegidas esperan el encabezado:

```http
Authorization: Bearer <token>
```

## Ejecución

1. Copia `.env.example` a `.env` y ajusta los valores:

```bash
cp .env.example .env
```

Variables usadas:

| Variable       | Descripción                                  |
| -------------- | -------------------------------------------- |
| `PORT`         | Puerto HTTP (3000 por defecto)               |
| `MONGODB_URI`  | Cadena de conexión de MongoDB                |
| `JWT_SECRET`   | Secreto usado para firmar los tokens         |
| `JWT_EXPIRES_IN` | Vigencia del token (se usa `1d`)           |

2. Instala, compila y ejecuta:

```bash
npm install
npm run start:dev
```

- API: `http://localhost:3000/api/v1`
- Swagger: `http://localhost:3000/api/docs`

En Swagger, usa el botón **Authorize** con el token devuelto por
`POST /api/v1/usuarios/login`.

## Pruebas

```bash
npm test          # pruebas unitarias y de controladores
npm run test:e2e  # prueba e2e de la aplicación
npm run lint      # análisis estático
npm run build     # compilación
```

## Roles

- `USER`: puede crear, consultar y actualizar pedidos.
- `ADMIN`: puede gestionar usuarios y eliminar pedidos.

El rol no se puede asignar durante el registro público; solo un administrador
puede cambiar el rol de un usuario.
