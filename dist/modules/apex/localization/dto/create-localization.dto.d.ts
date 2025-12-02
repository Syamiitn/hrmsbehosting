declare class CompanyDto {
    organizationId?: string;
    name?: string;
}
export declare class CreateLocalizationDto {
    country: string;
    currency: string;
    dateFormat: string;
    shiftTemplate: string;
    timezone: string;
    companies?: CompanyDto[];
}
export {};
