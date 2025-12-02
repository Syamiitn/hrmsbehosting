export interface JobTypeCompany {
    organizationId: string;
    name: string;
}
export declare class JobType {
    id: string;
    assignUuid(): void;
    code: string;
    category: string;
    jobType: string;
    payrollType: string;
    workingHours: number;
    status: string;
    example: string;
    isActive: boolean;
    companies?: JobTypeCompany[];
    benefits?: string[];
    countryRules?: string;
    createdAt: Date;
    updatedAt: Date;
}
