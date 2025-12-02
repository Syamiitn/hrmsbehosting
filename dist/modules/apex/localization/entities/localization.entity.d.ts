export interface LocalizationCompany {
    organizationId: string;
    name: string;
}
export declare class Localization {
    id: string;
    assignUuid(): void;
    country: string;
    currency: string;
    dateFormat: string;
    shiftTemplate: string;
    timezone: string;
    createdAt: Date;
    updatedAt: Date;
    companies?: LocalizationCompany[];
}
