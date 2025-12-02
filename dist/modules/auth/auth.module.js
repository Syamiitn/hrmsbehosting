"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const jwt_1 = require("@nestjs/jwt");
const passport_1 = require("@nestjs/passport");
const auth_controller_1 = require("./auth.controller");
const auth_service_1 = require("./auth.service");
const otp_code_entity_1 = require("./entities/otp-code.entity");
const revoked_token_entity_1 = require("./entities/revoked-token.entity");
const user_entity_1 = require("../apex/user/entities/user.entity");
const config_1 = require("@nestjs/config");
const jwt_strategy_1 = require("./strategies/jwt.strategy");
const email_service_1 = require("../../common/services/email.service");
const sms_service_1 = require("../../common/services/sms.service");
const otp_service_1 = require("./otp.service");
const employee_entity_1 = require("../employee/employee/entities/employee.entity");
const employee_job_details_entity_1 = require("../employee/employee-job-details/entities/employee-job-details.entity");
let AuthModule = class AuthModule {
};
exports.AuthModule = AuthModule;
exports.AuthModule = AuthModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule,
            passport_1.PassportModule,
            jwt_1.JwtModule.registerAsync({
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: async (config) => ({
                    secret: config.get('auth.jwtSecret'),
                    signOptions: { expiresIn: config.get('auth.jwtExpiresIn') },
                }),
            }),
            typeorm_1.TypeOrmModule.forFeature([user_entity_1.User, otp_code_entity_1.OtpCode, revoked_token_entity_1.RevokedToken, employee_entity_1.Employee, employee_job_details_entity_1.EmployeeJobDetails]),
        ],
        controllers: [auth_controller_1.AuthController],
        providers: [auth_service_1.AuthService, jwt_strategy_1.JwtStrategy, email_service_1.EmailService, sms_service_1.SmsService, otp_service_1.OtpService],
        exports: [auth_service_1.AuthService],
    })
], AuthModule);
//# sourceMappingURL=auth.module.js.map