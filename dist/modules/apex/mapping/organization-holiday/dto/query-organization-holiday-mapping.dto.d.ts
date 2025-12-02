export declare class QueryOrganizationHolidayMappingDto {
    page?: number;
    limit?: number;
    organizationId?: string;
    holidayId?: string;
    isActive?: boolean;
    createdByUserId?: string;
    sortBy?: 'createdAt' | 'order';
    sortOrder?: 'ASC' | 'DESC';
}
