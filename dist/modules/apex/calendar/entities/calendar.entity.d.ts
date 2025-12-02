export declare class Calendar {
    id: string;
    assignUuid(): void;
    name: string;
    code?: string | null;
    description?: string | null;
    timezone: string;
    country?: string | null;
    region?: string | null;
    effectiveFrom: string;
    effectiveTo?: string | null;
    isDefault: boolean;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
