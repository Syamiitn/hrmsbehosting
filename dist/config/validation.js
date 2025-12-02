"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.configValidationSchema = void 0;
const Joi = __importStar(require("joi"));
exports.configValidationSchema = Joi.object({
    DB_HOST: Joi.string().required(),
    DB_PORT: Joi.number().default(3306),
    DB_USER: Joi.string().required(),
    DB_PASS: Joi.string().allow(''),
    DB_NAME: Joi.string().required(),
    APP_PORT: Joi.number().default(3000),
    MAX_LEAVES: Joi.number().default(5),
    MAX_APPROVALS: Joi.number().default(3),
    MAX_CORRECTIONS: Joi.number().default(6),
    NODE_ENV: Joi.string()
        .valid('development', 'production', 'test')
        .default('development'),
    JWT_SECRET: Joi.string().default('changeme_jwt_secret'),
    JWT_EXPIRES_IN: Joi.string().default('3600s'),
    JWT_REFRESH_SECRET: Joi.string().allow(''),
    JWT_REFRESH_EXPIRES_IN: Joi.string().default('7d'),
    BCRYPT_SALT_ROUNDS: Joi.number().default(10),
    OTP_LENGTH: Joi.number().default(6),
    OTP_TTL_SECONDS: Joi.number().default(300),
    OTP_MAX_ATTEMPTS: Joi.number().default(5),
    MAIL_DRIVER: Joi.string()
        .valid('console', 'smtp', 'sendgrid')
        .default('console'),
    EMAIL_HOST: Joi.string().default('localhost'),
    EMAIL_PORT: Joi.number().default(587),
    EMAIL_SECURE: Joi.boolean().default(false),
    EMAIL_USER: Joi.string().allow(''),
    EMAIL_PASSWORD: Joi.string().allow(''),
    EMAIL_FROM: Joi.string().default('no-reply@example.com'),
    SENDGRID_API_KEY: Joi.string().allow(''),
    SMS_DRIVER: Joi.string().valid('console', 'twilio').default('console'),
    TWILIO_ACCOUNT_SID: Joi.string().allow(''),
    TWILIO_AUTH_TOKEN: Joi.string().allow(''),
    TWILIO_FROM: Joi.string().allow(''),
});
//# sourceMappingURL=validation.js.map