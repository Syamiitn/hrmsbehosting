import { ConfigService } from '@nestjs/config';
export declare class SmsService {
    private readonly config;
    private readonly logger;
    private client;
    private driver;
    private from;
    constructor(config: ConfigService);
    sendOtp(to: string, code: string): Promise<void>;
    sendPasswordResetSuccess(to: string): Promise<void>;
}
