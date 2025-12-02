export declare class QueryOrganizationShiftMappingDto {
    page?: number;
    limit?: number;
    organizationId?: string;
    shiftId?: string;
    isActive?: boolean;
    createdByUserId?: string;
    sortBy?: 'createdAt' | 'order';
    sortOrder?: 'ASC' | 'DESC';
}
