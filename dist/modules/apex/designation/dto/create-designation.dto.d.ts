declare class CompanyDto {
    organizationId?: string;
    name?: string;
}
export declare class CreateDesignationDto {
    id?: string;
    name: string;
    code?: string;
    description?: string;
    level?: number;
    departmentId?: string;
    isManagerial?: boolean;
    isActive?: boolean;
    companies?: CompanyDto[];
}
export {};
