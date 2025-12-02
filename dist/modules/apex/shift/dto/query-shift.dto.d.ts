export declare class QueryShiftDto {
    page?: number;
    limit?: number;
    search?: string;
    timezone?: string;
    isActive?: boolean;
    minTotalMinutes?: number;
    maxTotalMinutes?: number;
    sortBy?: 'createdAt' | 'name' | 'totalMinutes';
    sortOrder?: 'ASC' | 'DESC';
}
