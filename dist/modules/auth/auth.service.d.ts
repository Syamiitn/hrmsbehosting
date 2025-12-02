import { Repository } from 'typeorm';
import { User } from '../apex/user/entities/user.entity';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { OtpService } from './otp.service';
import { RevokedToken } from './entities/revoked-token.entity';
import { EmailService } from '../../common/services/email.service';
import { SmsService } from '../../common/services/sms.service';
import { EmployeeJobDetails } from '../employee/employee-job-details/entities/employee-job-details.entity';
import { Employee } from '../employee/employee/entities/employee.entity';
export interface JwtPayload {
    sub: string;
    email: string;
    emp: string;
    role: string;
    ver: number;
}
export interface AnnouncementDetails {
    employeeName: string;
    employeeCode: string;
    jobTitle: string;
    department: string;
    joiningDate: string;
    reportingManager: string;
    workLocation: string;
    photoUrl: string;
}
export declare class AuthService {
    private readonly usersRepo;
    private readonly empRepo;
    private readonly empJobRepo;
    private readonly revokedRepo;
    private readonly jwt;
    private readonly config;
    private readonly otpService;
    private readonly emailService;
    private readonly smsService;
    constructor(usersRepo: Repository<User>, empRepo: Repository<Employee>, empJobRepo: Repository<EmployeeJobDetails>, revokedRepo: Repository<RevokedToken>, jwt: JwtService, config: ConfigService, otpService: OtpService, emailService: EmailService, smsService: SmsService);
    private buildAnnouncementDetails;
    private getAllUsersEmails;
    private findUserWithPassword;
    private validatePassword;
    private signTokens;
    private hashPassword;
    login(emailOrPhone: string, password: string): Promise<{
        accessToken: string;
        refreshToken: string;
        requires2FA: boolean;
    }>;
    verifyLoginOtp(challengeId: string, code: string): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    resendOtp(challengeId: string): Promise<{
        challengeId: string;
    }>;
    requestPasswordReset(email: string): Promise<{
        ok: true;
    }>;
    validatePasswordResetToken(challengeId: string, code: string): Promise<{
        valid: true;
    }>;
    resetPassword(challengeId: string, code: string, newPassword: string): Promise<{
        success: true;
    }>;
    sendEnable2fa(user: Pick<User, 'id'>, channel: 'email' | 'sms' | 'all'): Promise<{
        challengeId: string;
    }>;
    confirmEnable2fa(challengeId: string, code: string): Promise<{
        success: boolean;
    }>;
    disable2fa(userId: number): Promise<{
        success: boolean;
    }>;
    refresh(refreshToken: string): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    logout(userId: string): Promise<{
        success: true;
    }>;
    revokeAccessToken(userId: string, jti: string, exp?: number): Promise<{
        success: true;
    }>;
}
