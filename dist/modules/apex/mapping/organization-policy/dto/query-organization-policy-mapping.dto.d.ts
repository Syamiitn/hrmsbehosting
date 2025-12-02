export declare class QueryOrganizationPolicyMappingDto {
    page?: number;
    limit?: number;
    organizationId?: string;
    policyId?: string;
    isActive?: boolean;
    createdByUserId?: string;
    sortBy?: 'createdAt' | 'order';
    sortOrder?: 'ASC' | 'DESC';
}
