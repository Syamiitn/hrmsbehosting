declare class CompanyDto {
    organizationId?: string;
    name?: string;
}
export declare class CreateDepartmentDto {
    id?: string;
    name: string;
    code: string;
    description?: string;
    isActive?: boolean;
    companies?: CompanyDto[];
}
export {};
