export interface DesignationCompany {
    organizationId: string;
    name: string;
}
export declare class Designation {
    id: string;
    assignUuid(): void;
    name: string;
    code?: string | null;
    description?: string | null;
    companies?: DesignationCompany[];
    level: number;
    departmentId?: string | null;
    isManagerial: boolean;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
