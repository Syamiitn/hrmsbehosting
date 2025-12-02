export declare class QueryDesignationDto {
    page?: number;
    limit?: number;
    search?: string;
    departmentId?: string;
    minLevel?: number;
    maxLevel?: number;
    isManagerial?: boolean;
    isActive?: boolean;
    sortBy?: 'createdAt' | 'name' | 'level';
    sortOrder?: 'ASC' | 'DESC';
}
