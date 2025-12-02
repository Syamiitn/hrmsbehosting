export declare class QueryCalendarDto {
    page?: number;
    limit?: number;
    search?: string;
    timezone?: string;
    country?: string;
    region?: string;
    isDefault?: boolean;
    isActive?: boolean;
    effectiveFromFrom?: string;
    effectiveFromTo?: string;
    effectiveToFrom?: string;
    effectiveToTo?: string;
    sortBy?: 'createdAt' | 'name' | 'effectiveFrom';
    sortOrder?: 'ASC' | 'DESC';
}
