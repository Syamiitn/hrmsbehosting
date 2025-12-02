import { TimeEntrySource, TimeEntryType } from '../entities/attendance-time-entry.entity';
export declare class QueryAttendanceTimeEntryDto {
    page?: number;
    limit?: number;
    employeeId?: string;
    dateFrom?: string;
    dateTo?: string;
    type?: TimeEntryType;
    source?: TimeEntrySource;
    search?: string;
    sortBy?: 'createdAt' | 'date' | 'startTime';
    sortOrder?: 'ASC' | 'DESC';
    isApproved?: boolean;
    hrId?: string;
    managerId?: string;
}
