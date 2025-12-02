export declare class QueryAttendanceSyncDto {
    employeeId?: string;
    deviceId?: string;
    status?: 'IN' | 'OUT';
    source?: 'BIOMETRIC' | 'MANUAL' | 'IMPORT';
    isValid?: boolean;
    dateFrom?: string;
    dateTo?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: 'ASC' | 'DESC';
}
