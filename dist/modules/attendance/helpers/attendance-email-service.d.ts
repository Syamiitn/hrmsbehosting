import { ConfigService } from '@nestjs/config';
export declare class MailService {
    private readonly config;
    private readonly logger;
    private transporter;
    private driver;
    private sendgridReady;
    constructor(config: ConfigService);
    sendCorrectionStatusUpdate(to: string, details: {
        correctionId: string;
        status: string | null;
        approverRole: string | null;
        approverName?: string | null;
        employeeName: string;
        requestedClockInTime: string | null;
        requestedClockOutTime: string | null;
        date: string | null;
    }): Promise<void>;
    sendLateArrivalNotice(dto: {
        employeeId?: string;
        employeeName?: string;
        employeeEmail?: string;
        departmentId?: string;
        departmentName?: string;
        lateCount?: number;
    }): Promise<void>;
}
