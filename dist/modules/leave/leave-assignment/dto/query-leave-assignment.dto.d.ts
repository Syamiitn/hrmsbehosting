export declare class QueryLeaveAssignmentDto {
    page?: number;
    limit?: number;
    employeeId?: string;
    leaveTypeId?: string;
    periodStartFrom?: string;
    periodStartTo?: string;
    isActive?: boolean;
    search?: string;
    minBalance?: number;
    maxBalance?: number;
    sortBy?: 'createdAt' | 'periodStart' | 'balance';
    sortOrder?: 'ASC' | 'DESC';
}
