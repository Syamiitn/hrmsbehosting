import { User } from '../../apex/user/entities/user.entity';
export declare enum OtpChannel {
    EMAIL = "email",
    SMS = "sms",
    ALL = "all"
}
export declare enum OtpPurpose {
    LOGIN = "login",
    ENABLE_2FA = "enable_2fa",
    RESET_PASSWORD = "reset_password"
}
export declare class OtpCode {
    id: string;
    assignUuid(): void;
    userId?: string | null;
    user?: User | null;
    channel: OtpChannel;
    destination: string;
    codeHash: string;
    purpose: OtpPurpose;
    expiresAt: Date;
    consumedAt?: Date | null;
    attempts: number;
    createdAt: Date;
    updatedAt: Date;
}
