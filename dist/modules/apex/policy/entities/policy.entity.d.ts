import { User } from '../../user/entities/user.entity';
export interface PolicyCompany {
    organizationId: string;
    name: string;
}
export declare class Policy {
    id: string;
    assignUuid(): void;
    policyCode: string;
    title: string;
    description?: string | null;
    category: string;
    documentUrl?: string | null;
    version: string;
    effectiveFrom?: string | null;
    effectiveTo?: string | null;
    isMandatory: boolean;
    isActive: boolean;
    visibleToRoles?: string[] | null;
    createdByUserId?: string | null;
    createdByUser?: User | null;
    createdAt: Date;
    companies?: PolicyCompany[];
    updatedAt: Date;
}
