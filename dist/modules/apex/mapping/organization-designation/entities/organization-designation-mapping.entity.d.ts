import { Organization } from '../../../organization/entities/organization.entity';
import { Designation } from '../../../designation/entities/designation.entity';
import { User } from '../../../user/entities/user.entity';
export declare class OrganizationDesignationMapping {
    id: string;
    assignUuid(): void;
    organizationId: string;
    designationId: string;
    organization: Organization;
    designation: Designation;
    order?: number | null;
    metadata?: Record<string, any>;
    createdByUserId?: string | null;
    createdByUser?: User | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
