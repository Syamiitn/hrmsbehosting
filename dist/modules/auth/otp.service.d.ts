import { Repository } from 'typeorm';
import { OtpChannel, OtpCode, OtpPurpose } from './entities/otp-code.entity';
import { ConfigService } from '@nestjs/config';
import { EmailService } from '../../common/services/email.service';
import { SmsService } from '../../common/services/sms.service';
export declare class OtpService {
    private readonly otpRepo;
    private readonly config;
    private readonly emailService;
    private readonly smsService;
    constructor(otpRepo: Repository<OtpCode>, config: ConfigService, emailService: EmailService, smsService: SmsService);
    private asDestObject;
    private generateNumericCode;
    private generateNumericCodeWithEight;
    private generateCodeWithRandomT;
    createAndSend(userId: string | null, destination: object, channel: OtpChannel, purpose: OtpPurpose): Promise<{
        challengeId: string;
    }>;
    createPasswordReset(userId: string, email: string): Promise<{
        challengeId: string;
    }>;
    verifyAndConsume(challengeId: string, code: string): Promise<OtpCode>;
    validate(challengeId: string, code: string): Promise<OtpCode>;
    cleanupExpired(): Promise<number>;
    resend(challengeId: string): Promise<{
        challengeId: string;
    }>;
}
