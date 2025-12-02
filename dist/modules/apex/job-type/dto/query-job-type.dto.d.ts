export declare class QueryJobTypeDto {
    page?: number;
    limit?: number;
    search?: string;
    category?: string;
    jobType?: string;
    payrollType?: string;
    status?: string;
    sortBy?: 'code' | 'category' | 'jobType' | 'payrollType' | 'workingHours' | 'createdAt';
    sortOrder?: 'ASC' | 'DESC';
}
