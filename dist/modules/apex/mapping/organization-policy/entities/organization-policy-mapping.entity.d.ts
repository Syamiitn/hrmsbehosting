import { Organization } from '../../../organization/entities/organization.entity';
import { Policy } from '../../../policy/entities/policy.entity';
import { User } from '../../../user/entities/user.entity';
export declare class OrganizationPolicyMapping {
    id: string;
    assignUuid(): void;
    organizationId: string;
    policyId: string;
    organization: Organization;
    policy: Policy;
    order?: number | null;
    metadata?: Record<string, any>;
    createdByUserId?: string | null;
    createdByUser?: User | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
