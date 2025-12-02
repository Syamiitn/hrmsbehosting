import { LeaveRequestStatus } from '../entities/leave-request.entity';
export declare class QueryLeaveRequestDto {
    page?: number;
    limit?: number;
    employeeId?: string;
    leaveTypeId?: string;
    status?: LeaveRequestStatus;
    startFrom?: string;
    endTo?: string;
    search?: string;
    sortBy?: 'createdAt' | 'startDate' | 'endDate';
    sortOrder?: 'ASC' | 'DESC';
    managerId?: string;
    hrId?: string;
    outdated?: boolean;
    overlapped?: boolean;
}
