"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var ApiLoggingInterceptor_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiLoggingInterceptor = void 0;
const common_1 = require("@nestjs/common");
const rxjs_1 = require("rxjs");
let ApiLoggingInterceptor = ApiLoggingInterceptor_1 = class ApiLoggingInterceptor {
    logger = new common_1.Logger(ApiLoggingInterceptor_1.name);
    intercept(context, next) {
        const httpContext = context.switchToHttp();
        const request = httpContext.getRequest();
        const response = httpContext.getResponse();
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
        return next.handle().pipe((0, rxjs_1.tap)(() => {
            const duration = Date.now() - startedAt;
            const statusCode = response?.statusCode;
            this.logger.warn(this.formatMessage('Completed', {
                method,
                path,
                userRef,
                requestId,
                statusCode,
                duration,
                clientId,
                userAgent,
                ip,
            }));
        }), (0, rxjs_1.catchError)((error) => {
            const duration = Date.now() - startedAt;
            const statusCode = error?.status ?? error?.statusCode;
            this.logger.error(this.formatMessage('Failed', {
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
            }));
            return (0, rxjs_1.throwError)(() => error);
        }));
    }
    formatMessage(stage, details) {
        const parts = [stage, `${details.method} ${details.path}`];
        if (details.statusCode !== undefined)
            parts.push(`status=${details.statusCode}`);
        if (details.duration !== undefined)
            parts.push(`duration=${details.duration}ms`);
        if (details.userRef)
            parts.push(`user=${details.userRef}`);
        if (details.requestId)
            parts.push(`requestId=${details.requestId}`);
        if (details.message)
            parts.push(`message=${details.message}`);
        if (details.clientId)
            parts.push(`clientId=${details.clientId}`);
        if (details.userAgent)
            parts.push(`userAgent=${details.userAgent}`);
        if (details.ip)
            parts.push(`ip=${details.ip}`);
        return parts.join(' | ');
    }
};
exports.ApiLoggingInterceptor = ApiLoggingInterceptor;
exports.ApiLoggingInterceptor = ApiLoggingInterceptor = ApiLoggingInterceptor_1 = __decorate([
    (0, common_1.Injectable)()
], ApiLoggingInterceptor);
//# sourceMappingURL=api-logging.interceptor.js.map