export declare class CreateAuditLogDto {
    actorId?: string;
    actorType?: string;
    action: string;
    entityName: string;
    entityId: string;
    changes?: Record<string, any>;
    metadata?: Record<string, any>;
    ipAddress?: string;
    userAgent?: string;
    message?: string;
    isSuccess?: boolean;
    isActive?: boolean;
}
