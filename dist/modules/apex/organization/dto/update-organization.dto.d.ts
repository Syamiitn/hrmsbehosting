declare class OrgInfoDto {
    orgName?: string;
    legalEntityName?: string;
    contactEmail?: string;
    contactNumber?: string;
    country?: string;
    type?: string;
}
declare class RegistrationDto {
    cin?: string;
    gstin?: string;
    pan?: string;
    tan?: string;
    currency?: string;
    timezone?: string;
}
declare class StatutoryDto {
    esi?: boolean;
    pfEpf?: boolean;
    gratuity?: boolean;
    includeHolidays?: boolean;
}
declare class DocumentsDto {
    required?: Record<string, string>;
    additional?: string[];
}
export declare class UpdateOrganizationDto {
    orgInfo?: OrgInfoDto;
    registration?: RegistrationDto;
    statutory?: StatutoryDto;
    documents?: DocumentsDto;
}
export {};
