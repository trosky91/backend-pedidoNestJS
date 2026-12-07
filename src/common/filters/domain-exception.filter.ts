import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpStatus,
} from '@nestjs/common';
import type { Response } from 'express';

import {
  DomainErrorCode,
  DomainException,
} from '../errors/domain.exception.js';

const ESTADOS: Record<DomainErrorCode, number> = {
  VALIDATION: HttpStatus.BAD_REQUEST,
  UNAUTHORIZED: HttpStatus.UNAUTHORIZED,
  CONFLICT: HttpStatus.CONFLICT,
  NOT_FOUND: HttpStatus.NOT_FOUND,
};

const NOMBRES: Record<DomainErrorCode, string> = {
  VALIDATION: 'Bad Request',
  UNAUTHORIZED: 'Unauthorized',
  CONFLICT: 'Conflict',
  NOT_FOUND: 'Not Found',
};

@Catch(DomainException)
export class DomainExceptionFilter implements ExceptionFilter {
  catch(exception: DomainException, host: ArgumentsHost): void {
    const response = host.switchToHttp().getResponse<Response>();
    const status = ESTADOS[exception.code] ?? HttpStatus.BAD_REQUEST;

    response.status(status).json({
      statusCode: status,
      message: exception.message,
      error: NOMBRES[exception.code] ?? 'Bad Request',
    });
  }
}
