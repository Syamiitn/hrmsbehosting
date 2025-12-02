export declare class QueryPolicyDto {
    page?: number;
    limit?: number;
    search?: string;
    category?: string;
    isMandatory?: boolean;
    isActive?: boolean;
    visibleToRole?: string;
    effectiveFromFrom?: string;
    effectiveFromTo?: string;
    effectiveToFrom?: string;
    effectiveToTo?: string;
    sortBy?: 'createdAt' | 'effectiveFrom' | 'effectiveTo' | 'title' | 'policyCode' | 'updatedAt';
    sortOrder?: 'ASC' | 'DESC';
}
