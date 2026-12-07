/**
 * Valida la configuración mínima para arrancar en cualquier entorno.
 * Se ejecuta una sola vez, al cargar `ConfigModule`, para fallar rápido
 * en el despliegue si falta una variable obligatoria.
 */
export function validateEnvironment(
  config: Record<string, unknown>,
): Record<string, unknown> {
  const requerida = (clave: string): string => {
    const valor = config[clave];

    if (typeof valor !== 'string' || valor.trim().length === 0) {
      throw new Error(
        `La variable de entorno ${clave} es obligatoria y no puede estar vacía`,
      );
    }

    return valor.trim();
  };

  const port = Number(config.PORT ?? 3000);

  if (!Number.isInteger(port) || port <= 0 || port > 65535) {
    throw new Error('PORT debe ser un número entero entre 1 y 65535');
  }

  return {
    ...config,
    PORT: port,
    MONGODB_URI: requerida('MONGODB_URI'),
    JWT_SECRET: requerida('JWT_SECRET'),
    JWT_EXPIRES_IN:
      typeof config.JWT_EXPIRES_IN === 'string' &&
      config.JWT_EXPIRES_IN.trim().length > 0
        ? config.JWT_EXPIRES_IN.trim()
        : '1d',
  };
}
