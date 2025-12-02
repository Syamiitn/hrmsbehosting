export declare class QueryOrganizationLocalizationMappingDto {
    page?: number;
    limit?: number;
    organizationId?: string;
    localizationId?: string;
    isActive?: boolean;
    createdByUserId?: string;
    sortBy?: 'createdAt' | 'order';
    sortOrder?: 'ASC' | 'DESC';
}
