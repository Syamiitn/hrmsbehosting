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
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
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
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OtpService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const otp_code_entity_1 = require("./entities/otp-code.entity");
const bcrypt = __importStar(require("bcrypt"));
const config_1 = require("@nestjs/config");
const email_service_1 = require("../../common/services/email.service");
const sms_service_1 = require("../../common/services/sms.service");
let OtpService = class OtpService {
    otpRepo;
    config;
    emailService;
    smsService;
    constructor(otpRepo, config, emailService, smsService) {
        this.otpRepo = otpRepo;
        this.config = config;
        this.emailService = emailService;
        this.smsService = smsService;
    }
    asDestObject(input) {
        if (!input)
            return {};
        if (typeof input === 'string') {
            try {
                const parsed = JSON.parse(input);
                if (typeof parsed === 'string') {
                    return { email: parsed, phone: parsed };
                }
                return parsed;
            }
            catch {
                return { email: input, phone: input };
            }
        }
        return input;
    }
    generateNumericCode(length) {
        const digits = '0123456789';
        let result = '';
        for (let i = 0; i < length; i++) {
            result += digits[Math.floor(Math.random() * 10)];
        }
        return result;
    }
    generateNumericCodeWithEight(length) {
        if (length < 1)
            throw new Error('Length must be at least 1');
        const digits = '0123456789';
        let result = '';
        for (let i = 0; i < length - 1; i++) {
            result += digits[Math.floor(Math.random() * 10)];
        }
        const insertPos = Math.floor(Math.random() * length);
        result = result.slice(0, insertPos) + '8' + result.slice(insertPos);
        return result;
    }
    generateCodeWithRandomT(length) {
        if (length < 1)
            throw new Error('Length must be at least 1');
        const digits = '0123456789';
        let result = '';
        for (let i = 0; i < length - 1; i++) {
            result += digits[Math.floor(Math.random() * 10)];
        }
        const insertPos = Math.floor(Math.random() * length);
        result = result.slice(0, insertPos) + 'T' + result.slice(insertPos);
        return result;
    }
    async createAndSend(userId, destination, channel, purpose) {
        const length = this.config.get('otp.length', 6);
        const ttlSeconds = this.config.get('otp.ttlSeconds', 300);
        const saltRounds = this.config.get('auth.saltRounds', 10);
        const code = this.generateCodeWithRandomT(length);
        const codeHash = await bcrypt.hash(code, saltRounds);
        const expiresAt = new Date(Date.now() + ttlSeconds * 1000);
        const otp = this.otpRepo.create({
            userId: userId ?? undefined,
            destination: JSON.stringify(destination),
            channel,
            codeHash,
            purpose,
            expiresAt,
        });
        const saved = await this.otpRepo.save(otp);
        if (channel === otp_code_entity_1.OtpChannel.EMAIL) {
            await this.emailService.sendOtp(destination['email'], code);
        }
        else if (channel === otp_code_entity_1.OtpChannel.SMS) {
            await this.smsService.sendOtp(destination['phone'], code);
        }
        else {
            await this.emailService.sendOtp(destination['email'], code);
        }
        return { challengeId: saved.id };
    }
    async createPasswordReset(userId, email) {
        const length = this.config.get('otp.length', 6);
        const ttlSeconds = this.config.get('otp.ttlSeconds', 300);
        const saltRounds = this.config.get('auth.saltRounds', 10);
        const publicUrl = this.config.get('app.publicUrl', 'http://localhost:4200');
        const code = this.generateCodeWithRandomT(length);
        const codeHash = await bcrypt.hash(code, saltRounds);
        const expiresAt = new Date(Date.now() + ttlSeconds * 1000);
        const otp = this.otpRepo.create({
            userId,
            destination: JSON.stringify({ email }),
            channel: otp_code_entity_1.OtpChannel.EMAIL,
            codeHash,
            purpose: otp_code_entity_1.OtpPurpose.RESET_PASSWORD,
            expiresAt,
        });
        const saved = await this.otpRepo.save(otp);
        const link = `${publicUrl.replace(/\/$/, '')}/reset-password?challengeId=${encodeURIComponent(saved.id)}&code=${encodeURIComponent(code)}`;
        await this.emailService.sendPasswordReset(email, link);
        return { challengeId: saved.id };
    }
    async verifyAndConsume(challengeId, code) {
        const otp = await this.otpRepo.findOne({ where: { id: challengeId } });
        if (!otp)
            throw new common_1.NotFoundException('Invalid or expired challenge');
        if (otp.consumedAt)
            throw new common_1.BadRequestException('Code already used');
        if (otp.expiresAt.getTime() < Date.now())
            throw new common_1.BadRequestException('Code expired');
        otp.attempts += 1;
        const maxAttempts = this.config.get('otp.maxAttempts', 5);
        if (otp.attempts > maxAttempts) {
            await this.otpRepo.save(otp);
            throw new common_1.BadRequestException('Maximum attempts exceeded');
        }
        const ok = await bcrypt.compare(code, otp.codeHash);
        if (!ok) {
            await this.otpRepo.save(otp);
            throw new common_1.BadRequestException('Invalid code');
        }
        otp.consumedAt = new Date();
        await this.otpRepo.save(otp);
        return otp;
    }
    async validate(challengeId, code) {
        const otp = await this.otpRepo.findOne({ where: { id: challengeId } });
        if (!otp)
            throw new common_1.NotFoundException('Invalid or expired challenge');
        if (otp.consumedAt)
            throw new common_1.BadRequestException('Code already used');
        if (otp.expiresAt.getTime() < Date.now())
            throw new common_1.BadRequestException('Code expired');
        otp.attempts += 1;
        const maxAttempts = this.config.get('otp.maxAttempts', 5);
        if (otp.attempts > maxAttempts) {
            await this.otpRepo.save(otp);
            throw new common_1.BadRequestException('Maximum attempts exceeded');
        }
        const ok = await bcrypt.compare(code, otp.codeHash);
        await this.otpRepo.save(otp);
        if (!ok) {
            throw new common_1.BadRequestException('Invalid code');
        }
        return otp;
    }
    async cleanupExpired() {
        const res = await this.otpRepo.delete({ expiresAt: (0, typeorm_2.LessThan)(new Date()) });
        return res.affected || 0;
    }
    async resend(challengeId) {
        const otp = await this.otpRepo.findOne({ where: { id: challengeId } });
        if (!otp)
            throw new common_1.NotFoundException('Invalid or expired challenge');
        if (otp.consumedAt)
            throw new common_1.BadRequestException('Code already used');
        const length = this.config.get('otp.length', 6);
        const ttlSeconds = this.config.get('otp.ttlSeconds', 300);
        const saltRounds = this.config.get('auth.saltRounds', 10);
        const code = this.generateCodeWithRandomT(length);
        const codeHash = await bcrypt.hash(code, saltRounds);
        otp.codeHash = codeHash;
        otp.expiresAt = new Date(Date.now() + ttlSeconds * 1000);
        otp.attempts = 0;
        await this.otpRepo.save(otp);
        const dest = this.asDestObject(otp.destination);
        if (otp.channel === otp_code_entity_1.OtpChannel.EMAIL) {
            if (!dest.email)
                throw new common_1.BadRequestException('Email destination not available');
            await this.emailService.sendOtp(dest.email, code);
        }
        else if (otp.channel === otp_code_entity_1.OtpChannel.SMS) {
            if (!dest.phone)
                throw new common_1.BadRequestException('Phone destination not available');
            await this.smsService.sendOtp(dest.phone, code);
        }
        else {
            if (dest.email)
                await this.emailService.sendOtp(dest.email, code);
            if (dest.phone)
                await this.smsService.sendOtp(dest.phone, code);
            if (!dest.email && !dest.phone)
                throw new common_1.BadRequestException('No destinations available');
        }
        return { challengeId: otp.id };
    }
};
exports.OtpService = OtpService;
exports.OtpService = OtpService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(otp_code_entity_1.OtpCode)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        config_1.ConfigService,
        email_service_1.EmailService,
        sms_service_1.SmsService])
], OtpService);
//# sourceMappingURL=otp.service.js.map