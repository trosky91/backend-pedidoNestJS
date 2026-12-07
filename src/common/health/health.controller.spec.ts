import { ServiceUnavailableException } from '@nestjs/common';
import type { Connection } from 'mongoose';
import { describe, expect, it } from 'vitest';

import { HealthController } from './health.controller.js';

const crearConexion = (readyState: number): Connection =>
  ({ readyState }) as Connection;

describe('HealthController', () => {
  it('responde ok cuando MongoDB está conectado', () => {
    const controlador = new HealthController(crearConexion(1));
    const respuesta = controlador.verificar();

    expect(respuesta.status).toBe('ok');
    expect(respuesta.mongo).toBe('conectado');
    expect(Date.parse(respuesta.timestamp)).not.toBeNaN();
  });

  it('responde 503 cuando MongoDB no está conectado', () => {
    const controlador = new HealthController(crearConexion(0));

    expect(() => controlador.verificar()).toThrow(
      ServiceUnavailableException,
    );
  });
});
