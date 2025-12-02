export declare class AuditLog {
    id: string;
    assignUuid(): void;
    actorId?: string | null;
    actorType?: string | null;
    action: string;
    entityName: string;
    entityId: string;
    changes?: Record<string, any> | null;
    metadata?: Record<string, any> | null;
    ipAddress?: string | null;
    userAgent?: string | null;
    message?: string | null;
    isSuccess: boolean;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
