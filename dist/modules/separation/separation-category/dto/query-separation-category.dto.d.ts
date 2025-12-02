export declare class QuerySeparationCategoryDto {
    page?: number;
    limit?: number;
    search?: string;
    isActive?: boolean;
    sortBy?: 'createdAt' | 'label' | 'code' | 'updatedAt';
    sortOrder?: 'ASC' | 'DESC';
}
