export declare class QueryOrganizationDto {
    page?: number;
    limit?: number;
    search?: string;
    groupId?: string;
    isActive?: boolean;
    countryName?: string;
    stateName?: string;
    cityName?: string;
    sortBy?: 'createdAt' | 'orgName' | 'orgCode' | 'updatedAt';
    sortOrder?: 'ASC' | 'DESC';
}
