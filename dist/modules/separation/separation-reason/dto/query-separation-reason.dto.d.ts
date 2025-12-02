export declare class QuerySeparationReasonDto {
    page?: number;
    limit?: number;
    search?: string;
    isActive?: boolean;
    tenantId?: string;
    sortBy?: 'createdAt' | 'name' | 'updatedAt';
    sortOrder?: 'ASC' | 'DESC';
}
