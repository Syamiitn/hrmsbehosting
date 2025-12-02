"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var SmsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SmsService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const twilio_1 = __importDefault(require("twilio"));
let SmsService = SmsService_1 = class SmsService {
    config;
    logger = new common_1.Logger(SmsService_1.name);
    client = null;
    driver;
    from;
    constructor(config) {
        this.config = config;
        this.driver = this.config.get('sms.driver', 'console');
        if (this.driver === 'twilio') {
            const sid = this.config.get('sms.twilioAccountSid');
            const token = this.config.get('sms.twilioAuthToken');
            this.from = this.config.get('sms.twilioFrom');
            if (sid && token) {
                this.client = (0, twilio_1.default)(sid, token);
            }
        }
    }
    async sendOtp(to, code) {
        const body = `Your SOGO OTP is: ${code}`;
        if (this.driver === 'console' || !this.client) {
            this.logger.log(`[SMS:console] To=${to} Body=${body}`);
            return;
        }
        if (!this.from) {
            throw new Error('SMS from number not configured');
        }
        this.logger.log(`[SMS:twilio] Sending OTP to ${to}`, to, this.from, body);
        await this.client.messages.create({ to, from: this.from, body });
    }
    async sendPasswordResetSuccess(to) {
        const body = `Your password has been reset successfully. If this wasn't you, contact support immediately.`;
        if (this.driver === 'console' || !this.client) {
            this.logger.log(`[SMS:console] To=${to} Body=${body}`);
            return;
        }
        if (!this.from) {
            throw new Error('SMS from number not configured');
        }
        this.logger.log(`[SMS:twilio] Sending reset-success to ${to}`);
        await this.client.messages.create({ to, from: this.from, body });
    }
};
exports.SmsService = SmsService;
exports.SmsService = SmsService = SmsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], SmsService);
//# sourceMappingURL=sms.service.js.map