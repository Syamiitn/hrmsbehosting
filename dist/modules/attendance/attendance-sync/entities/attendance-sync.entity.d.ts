export declare class AttendanceSync {
    id: string;
    employeeId: string;
    timestamp: Date;
    deviceId: string;
    status: 'IN' | 'OUT';
    source?: 'BIOMETRIC' | 'MANUAL' | 'IMPORT';
    syncReference?: string;
    isValid: boolean;
    resolutionNote?: string;
    createdAt: Date;
    updatedAt: Date;
}
