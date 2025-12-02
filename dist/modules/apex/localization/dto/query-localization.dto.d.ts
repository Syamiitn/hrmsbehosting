export declare class QueryLocalizationDto {
    page?: number;
    limit?: number;
    search?: string;
    timezone?: string;
    country?: string;
    sortBy?: 'country' | 'timezone' | 'createdAt';
    sortOrder?: 'ASC' | 'DESC';
}
