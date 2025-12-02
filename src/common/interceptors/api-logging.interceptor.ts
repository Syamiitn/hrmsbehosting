import { CallHandler, ExecutionContext, Injectable, Logger, NestInterceptor } from '@nestjs/common';
import { Observable, tap, catchError, throwError } from 'rxjs';

@Injectable()
export class ApiLoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger(ApiLoggingInterceptor.name);

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const httpContext = context.switchToHttp();
    const request = httpContext.getRequest() as any;
    const response = httpContext.getResponse() as any;

    if (!request) {
      return next.handle();
    }

    const { method } = request;
    const path = request.originalUrl ?? request.url;
    const requestId = request.headers['x-request-id'] ?? request.id ?? undefined;
    const user = request.user;
    const userRef = user?.id ?? user?.sub ?? user?.email ?? 'anonymous';
    const startedAt = Date.now();
    const ip = request.headers['x-forwarded-for'] || request.socket.remoteAddress;
    const userAgent = request.headers['user-agent'];
    const clientId = request.headers['x-client-id'];



    this.logger.warn(this.formatMessage('Incoming', { method, path, userRef, requestId, ip, clientId, userAgent }));

    return next.handle().pipe(
      tap(() => {
        const duration = Date.now() - startedAt;
        const statusCode = response?.statusCode;
        this.logger.warn(
          this.formatMessage('Completed', {
            method,
            path,
            userRef,
            requestId,
            statusCode,
            duration,
            clientId,
            userAgent,
            ip,
          }),
        );
      }),
      catchError((error) => {
        const duration = Date.now() - startedAt;
        const statusCode = error?.status ?? error?.statusCode;
        this.logger.error(
          this.formatMessage('Failed', {
            method,
            path,
            userRef,
            requestId,
            statusCode,
            duration,
            message: error?.message,
            clientId,
            userAgent,
            ip,
          }),
          // error?.response??'error?.response',
          // error?.cause??'error?.cause',
          // error?.driverError??'error?.driverError',
          // error?.stack??'error?.stack',
          // error?.code??'error?.code',
        );
        return throwError(() => error);
      }),
    );
  }

  private formatMessage(
    stage: 'Incoming' | 'Completed' | 'Failed',
    details: {
      method: string;
      path: string;
      userRef?: string;
      requestId?: string;
      statusCode?: number;
      duration?: number;
      message?: string;
      clientId?: string;
      userAgent?: string;
      ip?: string;
    },
  ): string {
    const parts: string[] = [stage, `${details.method} ${details.path}`];
    if (details.statusCode !== undefined) parts.push(`status=${details.statusCode}`);
    if (details.duration !== undefined) parts.push(`duration=${details.duration}ms`);
    if (details.userRef) parts.push(`user=${details.userRef}`);
    if (details.requestId) parts.push(`requestId=${details.requestId}`);
    if (details.message) parts.push(`message=${details.message}`);
    if (details.clientId) parts.push(`clientId=${details.clientId}`);
    if (details.userAgent) parts.push(`userAgent=${details.userAgent}`);
    if (details.ip) parts.push(`ip=${details.ip}`);
    return parts.join(' | ');
  }
}
