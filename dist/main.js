"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const api_logging_interceptor_1 = require("./common/interceptors/api-logging.interceptor");
const all_exceptions_filter_1 = require("./common/filters/all-exceptions.filter");
const app_module_1 = require("./app.module");
const throttler_exception_filter_1 = require("./common/filters/throttler-exception.filter");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    }));
    app.useGlobalInterceptors(new api_logging_interceptor_1.ApiLoggingInterceptor());
    app.useGlobalFilters(new all_exceptions_filter_1.AllExceptionsFilter());
    app.useGlobalFilters(new throttler_exception_filter_1.ThrottlerExceptionFilter());
    app.enableCors({
        origin: process.env.CORS_ORIGIN === '*' ? true : process.env.CORS_ORIGIN,
    });
    const swaggerConfig = new swagger_1.DocumentBuilder()
        .setTitle('HRMS API')
        .setDescription('API documentation for the HRMS service')
        .setVersion('1.0.0')
        .addBearerAuth({
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Paste your access token here.',
    }, 'access-token')
        .build();
    const swaggerDocument = swagger_1.SwaggerModule.createDocument(app, swaggerConfig);
    swagger_1.SwaggerModule.setup('api/docs', app, swaggerDocument, {
        swaggerOptions: { persistAuthorization: true },
    });
    await app.listen(process.env.PORT ?? 3001, '0.0.0.0');
}
bootstrap();
//# sourceMappingURL=main.js.map