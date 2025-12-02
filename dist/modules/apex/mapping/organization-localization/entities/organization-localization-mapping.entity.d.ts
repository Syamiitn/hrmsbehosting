import { Organization } from '../../../organization/entities/organization.entity';
import { Localization } from '../../../localization/entities/localization.entity';
import { User } from '../../../user/entities/user.entity';
export declare class OrganizationLocalizationMapping {
    id: string;
    assignUuid(): void;
    organizationId: string;
    localizationId: string;
    organization: Organization;
    localization: Localization;
    order?: number | null;
    metadata?: Record<string, any>;
    createdByUserId?: string | null;
    createdByUser?: User | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
