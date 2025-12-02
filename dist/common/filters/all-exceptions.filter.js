"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var AllExceptionsFilter_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AllExceptionsFilter = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const typeorm_1 = require("typeorm");
let AllExceptionsFilter = AllExceptionsFilter_1 = class AllExceptionsFilter extends core_1.BaseExceptionFilter {
    logger = new common_1.Logger(AllExceptionsFilter_1.name);
    async catch(exception, host) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();
        const request = ctx.getRequest();
        let status = common_1.HttpStatus.INTERNAL_SERVER_ERROR;
        let message = 'Something went wrong';
        let errorType = 'InternalServerError';
        const exce = exception;
        const msg = exce?.response?.message ?? exce?.message;
        if (exception instanceof common_1.HttpException) {
            status = exception.getStatus();
            message = Array.isArray(msg) ? msg.join(', ') : msg;
            errorType = exception.constructor.name;
        }
        else if (exception instanceof typeorm_1.QueryFailedError) {
            const err = exception;
            switch (err.code) {
                case 'ER_DUP_ENTRY':
                    status = common_1.HttpStatus.CONFLICT;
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
                    status = common_1.HttpStatus.CONFLICT;
                    errorType = 'ConflictException';
                    break;
                default:
                    message = 'Database error occurred.';
                    errorType = 'QueryFailedError';
            }
        }
        else if (exception instanceof Error) {
            status = exception.status ?? exception.statusCode ?? 500;
            message = msg ?? exception.message ?? 'Unhandled exception occurred.';
            errorType = exception.constructor?.name ?? 'Error';
        }
        else {
            message = typeof exception === 'string' ? exception : JSON.stringify(exception);
            status = 500;
            errorType = 'UnknownException';
        }
        response.status(status).json({
            statusCode: status,
            errorType,
            message,
            timestamp: new Date().toISOString(),
            path: request.url,
            method: request.method,
        });
    }
};
exports.AllExceptionsFilter = AllExceptionsFilter;
exports.AllExceptionsFilter = AllExceptionsFilter = AllExceptionsFilter_1 = __decorate([
    (0, common_1.Catch)()
], AllExceptionsFilter);
//# sourceMappingURL=all-exceptions.filter.js.map