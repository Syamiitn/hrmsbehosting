export declare class QueryOrganizationLeaveTypeMappingDto {
    page?: number;
    limit?: number;
    organizationId?: string;
    leaveTypeId?: string;
    isActive?: boolean;
    createdByUserId?: string;
    sortBy?: 'createdAt' | 'order';
    sortOrder?: 'ASC' | 'DESC';
}
