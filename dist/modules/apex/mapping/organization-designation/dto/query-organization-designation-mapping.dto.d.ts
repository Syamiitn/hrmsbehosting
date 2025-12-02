export declare class QueryOrganizationDesignationMappingDto {
    page?: number;
    limit?: number;
    organizationId?: string;
    designationId?: string;
    isActive?: boolean;
    createdByUserId?: string;
    sortBy?: 'createdAt' | 'order';
    sortOrder?: 'ASC' | 'DESC';
}
