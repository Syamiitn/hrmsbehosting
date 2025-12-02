export interface DepartmentCompany {
    organizationId: string;
    name: string;
}
export declare class Department {
    id: string;
    assignUuid(): void;
    name: string;
    code: string;
    description?: string;
    companies?: DepartmentCompany[];
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
