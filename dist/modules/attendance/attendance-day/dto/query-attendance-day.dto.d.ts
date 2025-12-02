import { AttendanceStatus } from '../entities/attendance-day.entity';
export declare class QueryAttendanceDayDto {
    page?: number;
    limit?: number;
    employeeId?: string;
    status?: AttendanceStatus;
    dateFrom?: string;
    dateTo?: string;
    search?: string;
    sortBy?: 'createdAt' | 'date' | 'employeeId';
    sortOrder?: 'ASC' | 'DESC';
    isApproved?: boolean;
    hrId?: string;
    managerId?: string;
    departmentId?: string;
    month?: number;
    year?: number;
}
