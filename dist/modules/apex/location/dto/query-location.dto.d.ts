export declare class QueryLocationDto {
    page?: number;
    limit?: number;
    search?: string;
    city?: string;
    state?: string;
    country?: string;
    isActive?: boolean;
    sortBy?: 'createdAt' | 'name' | 'city';
    sortOrder?: 'ASC' | 'DESC';
}
