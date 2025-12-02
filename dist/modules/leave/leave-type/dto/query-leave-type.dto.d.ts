export declare class QueryLeaveTypeDto {
    page?: number;
    limit?: number;
    search?: string;
    isActive?: boolean;
    isPaid?: boolean;
    requiresApproval?: boolean;
    minDays?: number;
    maxDays?: number;
    sortBy?: 'createdAt' | 'name' | 'maxDaysPerYear';
    sortOrder?: 'ASC' | 'DESC';
}
