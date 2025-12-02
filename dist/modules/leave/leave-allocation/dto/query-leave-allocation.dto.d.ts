export declare class QueryLeaveAllocationDto {
    page?: number;
    limit?: number;
    employeeId?: number;
    leaveTypeId?: number;
    year?: number;
    minDays?: number;
    maxDays?: number;
    search?: string;
    sortBy?: 'createdAt' | 'year' | 'allocatedDays';
    sortOrder?: 'ASC' | 'DESC';
}
