import { User } from '../../user/entities/user.entity';
export declare class Organization {
    id: string;
    assignUuid(): void;
    orgCode: string;
    orgName: string;
    legalEntityName?: string | null;
    domainName?: string | null;
    industryType?: string | null;
    countryName?: string | null;
    stateName?: string | null;
    cityName?: string | null;
    defaultCurrency?: string | null;
    defaultTimezone?: string | null;
    defaultLanguage?: string | null;
    logoUrl?: string | null;
    contactEmail?: string | null;
    contactPhone?: string | null;
    groupId?: string | null;
    group?: Organization | null;
    isActive: boolean;
    createdByUserId?: string | null;
    createdByUser?: User | null;
    createdAt: Date;
    updatedAt: Date;
}
