import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';
import { QueryFailedError } from 'typeorm';
import { Request, Response } from 'express';

@Catch()
export class AllExceptionsFilter extends BaseExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  async catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message: any = 'Something went wrong';
    let errorType = 'InternalServerError';

    const exce: any = exception;
    const msg = exce?.response?.message ?? exce?.message;

    // 🧩 Handle known NestJS HttpExceptions
    if (exception instanceof HttpException) {
      status = exception.getStatus();
      message = Array.isArray(msg) ? msg.join(', ') : msg;
      errorType = exception.constructor.name;
    }

    // 🧩 Handle TypeORM errors
    else if (exception instanceof QueryFailedError) {
      const err: any = exception;
      switch (err.code) {
        case 'ER_DUP_ENTRY':
          status = HttpStatus.CONFLICT;
          message = 'Record already exists.';
          errorType = 'ConflictException';
          break;

        case 'ER_NO_REFERENCED_ROW_2':
          const columnMatch = err.message.match(/FOREIGN KEY \(`([^`]+)`\)/);
          const refTableMatch = err.message.match(/REFERENCES `([^`]+)`/);
          const column = columnMatch?.[1];
          const refTable = refTableMatch?.[1];
          message = column && refTable
            ? `Invalid ${column} — no matching record in ${refTable}.`
            : 'Invalid reference. Related record not found.';
          status = HttpStatus.CONFLICT;
          errorType = 'ConflictException';
          break;

        default:
          message = 'Database error occurred.';
          errorType = 'QueryFailedError';
      }
    }

    // 🧩 Handle unknown or custom JS Errors
    else if (exception instanceof Error) {
      status = (exception as any).status ?? (exception as any).statusCode ?? 500;
      message = msg ?? exception.message ?? 'Unhandled exception occurred.';
      errorType = exception.constructor?.name ?? 'Error';
    }

    // 🧩 Handle anything else (non-Error objects)
    else {
      message = typeof exception === 'string' ? exception : JSON.stringify(exception);
      status = 500;
      errorType = 'UnknownException';
    }

    // 🪵 Log the error
    // this.logger.error(
    //   `[${request.method}] ${request.url} → ${errorType}: ${message}`,
    //   exception instanceof Error ? exception.stack : undefined,
    // );

    // 📤 Respond with structured error
    response.status(status).json({
      statusCode: status,
      errorType,
      message,
      timestamp: new Date().toISOString(),
      path: request.url,
      method: request.method,
    });
  }
}
