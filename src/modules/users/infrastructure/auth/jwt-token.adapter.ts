import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

import type {
  TokenGeneratorPort,
  TokenPayload,
} from '../../domain/ports/out/token-generator.port.js';

@Injectable()
export class JwtTokenAdapter implements TokenGeneratorPort {
  constructor(private readonly jwtService: JwtService) {}

  async generar(payload: TokenPayload): Promise<string> {
    return this.jwtService.signAsync(payload);
  }
}
