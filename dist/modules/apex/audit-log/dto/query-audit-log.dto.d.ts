export declare class QueryAuditLogDto {
    page?: number;
    limit?: number;
    actorId?: string;
    action?: string;
    entityName?: string;
    entityId?: string;
    isSuccess?: boolean;
    search?: string;
    createdFrom?: string;
    createdTo?: string;
    sortBy?: 'createdAt' | 'action' | 'entityName';
    sortOrder?: 'ASC' | 'DESC';
}
