export declare class QueryOrganizationDepartmentMappingDto {
    page?: number;
    limit?: number;
    organizationId?: string;
    departmentId?: string;
    isActive?: boolean;
    createdByUserId?: string;
    sortBy?: 'createdAt' | 'order';
    sortOrder?: 'ASC' | 'DESC';
}
