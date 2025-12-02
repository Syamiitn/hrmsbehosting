declare class CompanyDto {
    organizationId?: string;
    name?: string;
}
export declare class CreatePolicyDto {
    policyCode: string;
    id?: string;
    title: string;
    description?: string;
    category?: string;
    documentUrl?: string;
    version?: string;
    effectiveFrom?: string;
    effectiveTo?: string;
    isMandatory?: boolean;
    isActive?: boolean;
    visibleToRoles?: string[];
    createdByUserId?: string;
    companies?: CompanyDto[];
}
export {};
