declare class CompanyDto {
    organizationId?: string;
    name?: string;
}
export declare class CreateJobTypeDto {
    code: string;
    category: string;
    jobType: string;
    payrollType: string;
    workingHours: number;
    status: string;
    isActive?: boolean;
    example: string;
    benefits?: string[];
    countryRules?: string;
    companies?: CompanyDto[];
}
export {};
