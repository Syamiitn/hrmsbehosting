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
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("../apex/user/entities/user.entity");
const bcrypt = __importStar(require("bcrypt"));
const jwt_1 = require("@nestjs/jwt");
const config_1 = require("@nestjs/config");
const otp_code_entity_1 = require("./entities/otp-code.entity");
const otp_service_1 = require("./otp.service");
const revoked_token_entity_1 = require("./entities/revoked-token.entity");
const email_service_1 = require("../../common/services/email.service");
const sms_service_1 = require("../../common/services/sms.service");
const employee_job_details_entity_1 = require("../employee/employee-job-details/entities/employee-job-details.entity");
const employee_entity_1 = require("../employee/employee/entities/employee.entity");
let AuthService = class AuthService {
    usersRepo;
    empRepo;
    empJobRepo;
    revokedRepo;
    jwt;
    config;
    otpService;
    emailService;
    smsService;
    constructor(usersRepo, empRepo, empJobRepo, revokedRepo, jwt, config, otpService, emailService, smsService) {
        this.usersRepo = usersRepo;
        this.empRepo = empRepo;
        this.empJobRepo = empJobRepo;
        this.revokedRepo = revokedRepo;
        this.jwt = jwt;
        this.config = config;
        this.otpService = otpService;
        this.emailService = emailService;
        this.smsService = smsService;
    }
    async buildAnnouncementDetails(emp, overrides) {
        const details = {
            employeeName: emp?.personalDetails?.displayName ?? '',
            employeeCode: emp?.employeeCode ?? '',
            jobTitle: emp?.jobDetails?.[0]?.jobTitle ?? '',
            department: emp?.jobDetails?.[0]?.department ?? '',
            joiningDate: emp?.hireDate ?? '',
            reportingManager: emp?.jobDetails?.[0]?.manager ?? '',
            workLocation: emp?.jobDetails?.[0]?.workLocation ?? '',
            photoUrl: emp?.personalDetails?.bloodGroup ?? '',
            ...overrides,
        };
        return details;
    }
    async getAllUsersEmails() {
        const emails = await this.usersRepo
            .createQueryBuilder('user')
            .select('user.email')
            .where('user.isActive = :active', { active: true })
            .andWhere('user.email IS NOT NULL')
            .getMany();
        const emailsList = emails.map(e => e.email);
        console.log(emailsList, 'from getting emails');
        return emailsList;
    }
    async findUserWithPassword(emailOrPhone) {
        const qb = this.usersRepo
            .createQueryBuilder('u')
            .leftJoinAndSelect('u.employee', 'employee')
            .addSelect('u.passwordHash')
            .where('u.email = :val OR u.phone = :val', { val: emailOrPhone })
            .andWhere('u.isActive = :active', { active: true });
        const user = await qb.getOne();
        return user || null;
    }
    async validatePassword(password, hash) {
        return bcrypt.compare(password, hash);
    }
    async signTokens(user) {
        console.log(user, 11111111111);
        const payload = {
            sub: user.id,
            email: user.email,
            emp: user.employee.id,
            role: user.role,
            ver: user.tokenVersion ?? 0,
        };
        const accessToken = await this.jwt.signAsync(payload, {
            secret: this.config.get('auth.jwtSecret'),
            expiresIn: this.config.get('auth.jwtExpiresIn'),
            jwtid: (Math.random().toString(36).slice(2) +
                Math.random().toString(36).slice(2)).slice(0, 24),
        });
        const refreshToken = await this.jwt.signAsync(payload, {
            secret: this.config.get('auth.refreshSecret') ||
                this.config.get('auth.jwtSecret'),
            expiresIn: this.config.get('auth.refreshExpiresIn'),
            jwtid: (Math.random().toString(36).slice(2) +
                Math.random().toString(36).slice(2)).slice(0, 24),
        });
        return { accessToken, refreshToken };
    }
    hashPassword(password) {
        if (!password || password.length < 8)
            throw new common_1.BadRequestException('Password must be at least 8 characters');
        const rounds = this.config.get('auth.saltRounds', 10);
        return bcrypt.hashSync(password, rounds);
    }
    async login(emailOrPhone, password) {
        const user = await this.findUserWithPassword(emailOrPhone);
        if (!user)
            throw new common_1.UnauthorizedException('Invalid username');
        const ok = await this.validatePassword(password, user.passwordHash);
        if (!ok)
            throw new common_1.UnauthorizedException('Invalid password');
        const tokens = await this.signTokens(user);
        await this.usersRepo.update(user.id, { lastLoginAt: new Date() });
        return { requires2FA: false, ...tokens };
    }
    async verifyLoginOtp(challengeId, code) {
        const otp = await this.otpService.verifyAndConsume(challengeId, code);
        if (otp.purpose !== otp_code_entity_1.OtpPurpose.LOGIN)
            throw new common_1.BadRequestException('Invalid challenge purpose');
        if (!otp.userId)
            throw new common_1.BadRequestException('Invalid challenge user');
        const user = await this.usersRepo.findOne({ where: { id: otp.userId } });
        if (!user)
            throw new common_1.BadRequestException('User not found');
        const tokens = await this.signTokens(user);
        if (!user.lastLoginAt) {
            const recipients = await this.getAllUsersEmails();
            const id = user.employee.id ?? '';
            const employee = await this.empRepo.findOne({ where: { id } });
            const announcementDetails = await this.buildAnnouncementDetails(employee ?? {});
            await this.emailService.sendNewEmployeeAnnouncement(recipients, announcementDetails);
        }
        await this.usersRepo.update(user.id, { lastLoginAt: new Date() });
        return tokens;
    }
    async resendOtp(challengeId) {
        return this.otpService.resend(challengeId);
    }
    async requestPasswordReset(email) {
        const user = await this.usersRepo.findOne({ where: { email } });
        if (!user || !user.isActive) {
            return { ok: true };
        }
        const result = await this.otpService.createPasswordReset(user.id, user.email);
        return { ok: true, ...result };
    }
    async validatePasswordResetToken(challengeId, code) {
        const otp = await this.otpService.validate(challengeId, code);
        if (otp.purpose !== otp_code_entity_1.OtpPurpose.RESET_PASSWORD)
            throw new common_1.BadRequestException('Invalid challenge purpose');
        return { valid: true };
    }
    async resetPassword(challengeId, code, newPassword) {
        const otp = await this.otpService.verifyAndConsume(challengeId, code);
        if (otp.purpose !== otp_code_entity_1.OtpPurpose.RESET_PASSWORD)
            throw new common_1.BadRequestException('Invalid challenge purpose');
        if (!otp.userId)
            throw new common_1.BadRequestException('Invalid challenge user');
        const user = await this.usersRepo.findOne({ where: { id: otp.userId } });
        if (!user)
            throw new common_1.BadRequestException('User not found');
        const passwordHash = this.hashPassword(newPassword);
        await this.usersRepo.update(user.id, { passwordHash });
        try {
            if (user.email)
                await this.emailService.sendPasswordResetSuccess(user.email);
        }
        catch (e) { }
        try {
            if (user.phone)
                await this.smsService.sendPasswordResetSuccess(user.phone);
        }
        catch (e) { }
        return { success: true };
    }
    async sendEnable2fa(user, channel) {
        const fullUser = await this.usersRepo.findOne({ where: { id: user.id } });
        if (!fullUser)
            throw new common_1.BadRequestException('User not found');
        const destination = {
            ...(channel === 'email' && { email: fullUser.email }),
            ...(channel === 'sms' && { phone: fullUser.phone }),
            ...(channel === 'all' && {
                email: fullUser.email,
                phone: fullUser.phone,
            }),
        };
        if ((channel === 'email' && !destination.email) ||
            (channel === 'sms' && !destination.phone) ||
            (channel === 'all' && !destination.email && !destination.phone)) {
            throw new common_1.BadRequestException(`User ${channel} not set`);
        }
        const otpChannel = channel === 'email'
            ? otp_code_entity_1.OtpChannel.EMAIL
            : channel === 'sms'
                ? otp_code_entity_1.OtpChannel.SMS
                : otp_code_entity_1.OtpChannel.ALL;
        const { challengeId } = await this.otpService.createAndSend(fullUser.id, destination, otpChannel, otp_code_entity_1.OtpPurpose.ENABLE_2FA);
        return { challengeId };
    }
    async confirmEnable2fa(challengeId, code) {
        const otp = await this.otpService.verifyAndConsume(challengeId, code);
        if (otp.purpose !== otp_code_entity_1.OtpPurpose.ENABLE_2FA)
            throw new common_1.BadRequestException('Invalid challenge purpose');
        if (!otp.userId)
            throw new common_1.BadRequestException('Invalid challenge user');
        const user = await this.usersRepo.findOne({ where: { id: otp.userId } });
        if (!user)
            throw new common_1.BadRequestException('User not found');
        user.twoFactorEnabled = true;
        user.twoFactorMethod =
            otp.channel === otp_code_entity_1.OtpChannel.EMAIL
                ? 'email'
                : otp.channel === otp_code_entity_1.OtpChannel.SMS
                    ? 'sms'
                    : 'all';
        await this.usersRepo.save(user);
        return { success: true };
    }
    async disable2fa(userId) {
        await this.usersRepo.update(userId, {
            twoFactorEnabled: false,
            twoFactorMethod: null,
        });
        return { success: true };
    }
    async refresh(refreshToken) {
        try {
            const decoded = await this.jwt.verifyAsync(refreshToken, {
                secret: this.config.get('auth.refreshSecret') ||
                    this.config.get('auth.jwtSecret'),
            });
            const user = await this.usersRepo.findOne({ where: { id: decoded.sub } });
            if (!user || !user.isActive)
                throw new common_1.UnauthorizedException();
            const tokenVer = typeof decoded.ver === 'string' ? decoded.ver : 0;
            if (tokenVer !== user.tokenVersion)
                throw new common_1.UnauthorizedException();
            return this.signTokens(user);
        }
        catch (e) {
            throw new common_1.UnauthorizedException('Invalid refresh token');
        }
    }
    async logout(userId) {
        const user = await this.usersRepo.findOne({ where: { id: userId } });
        if (!user)
            throw new common_1.UnauthorizedException();
        await this.usersRepo.update(userId, {
            tokenVersion: (user.tokenVersion || 0) + 1,
        });
        return { success: true };
    }
    async revokeAccessToken(userId, jti, exp) {
        if (!jti)
            return { success: true };
        const expiresAt = exp
            ? new Date(exp * 1000)
            : new Date(Date.now() + 60 * 60 * 1000);
        const existing = await this.revokedRepo.findOne({ where: { jti } });
        if (!existing) {
            const rec = this.revokedRepo.create({ jti, userId, expiresAt });
            await this.revokedRepo.save(rec);
        }
        return { success: true };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __param(1, (0, typeorm_1.InjectRepository)(employee_entity_1.Employee)),
    __param(2, (0, typeorm_1.InjectRepository)(employee_job_details_entity_1.EmployeeJobDetails)),
    __param(3, (0, typeorm_1.InjectRepository)(revoked_token_entity_1.RevokedToken)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        jwt_1.JwtService,
        config_1.ConfigService,
        otp_service_1.OtpService,
        email_service_1.EmailService,
        sms_service_1.SmsService])
], AuthService);
//# sourceMappingURL=auth.service.js.map