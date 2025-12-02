import { ConfigService } from '@nestjs/config';
export declare class EmailService {
    private readonly config;
    private readonly logger;
    private transporter;
    private driver;
    private sendgridReady;
    constructor(config: ConfigService);
    sendOtp(to: string, code: string): Promise<void>;
    sendPasswordReset(to: string, link: string): Promise<void>;
    sendPasswordResetSuccess(to: string): Promise<void>;
    sendOnboardingSuccess(to: string, details: {
        employeeName: string;
        employeeCode: string;
        jobTitle?: string;
        department?: string;
        joiningDate: string;
        reportingManager?: string;
        temporaryPassword: string;
    }): Promise<void>;
    sendNewEmployeeAnnouncement(recipients: string[], details: {
        employeeName: string;
        employeeCode: string;
        jobTitle?: string;
        department?: string;
        joiningDate: string;
        reportingManager?: string;
        workLocation?: string;
        photoUrl?: string;
    }): Promise<void>;
}
