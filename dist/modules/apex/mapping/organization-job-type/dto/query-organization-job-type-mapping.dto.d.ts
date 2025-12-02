export declare class QueryOrganizationJobTypeMappingDto {
    page?: number;
    limit?: number;
    organizationId?: string;
    jobTypeId?: string;
    isActive?: boolean;
    createdByUserId?: string;
    sortBy?: 'createdAt' | 'order';
    sortOrder?: 'ASC' | 'DESC';
}
