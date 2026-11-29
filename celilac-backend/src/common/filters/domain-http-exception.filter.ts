import { ArgumentsHost, Catch, HttpStatus, Logger } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';
import { OrderNotFoundException } from '../exceptions/order-not-found.exception.js';
import { PaymentNotFoundException } from '../exceptions/payment-not-found.exception.js';
import { PaymentNotApprovedException } from '../exceptions/payment-not-approved.exception.js';
import { OrderAlreadyConfirmedException } from '../exceptions/order-already-confirmed.exception.js';
import { InvalidProductNameException } from '../exceptions/invalid-product-name.exception.js';
import { InvalidPaginationException } from '../exceptions/invalid-pagination.exception.js';
import { ProductPersistenceFailedException } from '../exceptions/product-persistence-failed.exception.js';
import { ProductNotFoundException } from '../exceptions/product-not-found.exception.js';
import { InvalidProductIdException } from '../exceptions/invalid-product-id.exception.js';
import { ProductLookupFailedException } from '../exceptions/product-lookup-failed.exception.js';
import { InvalidLoginDataException } from '../exceptions/invalid-login-data.exception.js';
import { InvalidCredentialsException } from '../exceptions/invalid-credentials.exception.js';
import { UserLookupFailedException } from '../exceptions/user-lookup-failed.exception.js';
import type { Response } from 'express';

type DomainExceptionClass = new (...args: never[]) => Error;

const DOMAIN_EXCEPTION_STATUS = new Map<DomainExceptionClass, HttpStatus>([
  [OrderNotFoundException, HttpStatus.NOT_FOUND],
  [PaymentNotFoundException, HttpStatus.NOT_FOUND],
  [OrderAlreadyConfirmedException, HttpStatus.CONFLICT],
  [PaymentNotApprovedException, HttpStatus.UNPROCESSABLE_ENTITY],
  [InvalidProductNameException, HttpStatus.BAD_REQUEST],
  [InvalidPaginationException, HttpStatus.BAD_REQUEST],
  [ProductPersistenceFailedException, HttpStatus.INTERNAL_SERVER_ERROR],
  [ProductNotFoundException, HttpStatus.NOT_FOUND],
  [InvalidProductIdException, HttpStatus.BAD_REQUEST],
  [ProductLookupFailedException, HttpStatus.INTERNAL_SERVER_ERROR],
  [InvalidLoginDataException, HttpStatus.BAD_REQUEST],
  [InvalidCredentialsException, HttpStatus.UNAUTHORIZED],
  [UserLookupFailedException, HttpStatus.INTERNAL_SERVER_ERROR],
]);

// Exceções de domínio respondidas no mesmo formato do ValidationPipe (ADR-004): message em lista e error "Bad Request".
const VALIDATION_STYLE_EXCEPTIONS: DomainExceptionClass[] = [
  InvalidProductNameException,
  InvalidPaginationException,
  InvalidProductIdException,
  InvalidLoginDataException,
];

@Catch()
export class DomainHttpExceptionFilter extends BaseExceptionFilter {
  private readonly causeLogger = new Logger(DomainHttpExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const status = this.resolveStatus(exception);
    if (status === undefined) {
      return super.catch(exception, host);
    }

    const error = exception as Error;
    const response = host.switchToHttp().getResponse<Response>();

    // A causa da falha na consulta do login vai só para o registro do servidor,
    // sem os parâmetros enviados ao banco (ADR-016).
    if (exception instanceof UserLookupFailedException) {
      const { cause } = exception;
      this.causeLogger.error(
        exception.message,
        cause instanceof Error ? cause.stack : String(cause),
      );
    }

    if (
      VALIDATION_STYLE_EXCEPTIONS.some(
        (ExceptionClass) => exception instanceof ExceptionClass,
      )
    ) {
      response.status(status).json({
        statusCode: status,
        message: [error.message],
        error: 'Bad Request',
      });
      return;
    }

    response.status(status).json({
      statusCode: status,
      message: error.message,
      error: error.name,
    });
  }

  private resolveStatus(exception: unknown): HttpStatus | undefined {
    for (const [ExceptionClass, status] of DOMAIN_EXCEPTION_STATUS.entries()) {
      if (exception instanceof ExceptionClass) {
        return status;
      }
    }
    return undefined;
  }
}
