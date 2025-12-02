export declare enum HolidayType {
    PUBLIC = "public",
    COMPANY = "company",
    OPTIONAL = "optional",
    BANK = "bank",
    NATIONAL = "national",
    REGIONAL = "regional"
}
export interface HolidayCompany {
    organizationId: string;
    name: string;
}
export declare class Holiday {
    id: string;
    assignUuid(): void;
    name: string;
    date: string;
    type: HolidayType;
    isRecurring: boolean;
    country?: string | null;
    state?: string | null;
    city?: string | null;
    description?: string | null;
    isActive: boolean;
    companies?: HolidayCompany[];
    createdAt: Date;
    updatedAt: Date;
}
