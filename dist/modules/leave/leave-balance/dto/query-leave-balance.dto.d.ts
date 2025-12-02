export declare class QueryLeaveBalanceDto {
    page?: number;
    limit?: number;
    search?: string;
    sortBy?: 'createdAt' | 'startDate' | 'endDate';
    sortOrder?: 'ASC' | 'DESC';
    employeeId?: string;
    leaveTypeId?: string;
    isLimitReached?: boolean;
    hrId?: string;
    managerId?: string;
}
