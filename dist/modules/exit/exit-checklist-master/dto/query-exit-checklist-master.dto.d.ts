export declare class QueryExitChecklistMasterDto {
    page?: number;
    limit?: number;
    search?: string;
    category?: string;
    isMandatory?: boolean;
    isActive?: boolean;
    defaultAssigneeId?: string;
    sortBy?: 'createdAt' | 'name' | 'category';
    sortOrder?: 'ASC' | 'DESC';
}
