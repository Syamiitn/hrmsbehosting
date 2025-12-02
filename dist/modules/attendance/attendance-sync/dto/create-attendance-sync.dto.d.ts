export declare class CreateAttendanceSyncDto {
    employeeId: string;
    timestamp: string;
    deviceId: string;
    status: 'IN' | 'OUT';
    source?: 'BIOMETRIC' | 'MANUAL' | 'IMPORT';
    syncReference?: string;
    isValid?: boolean;
    resolutionNote?: string;
}
