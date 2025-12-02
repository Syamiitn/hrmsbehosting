import { Organization } from '../../../organization/entities/organization.entity';
import { Shift } from '../../../shift/entities/shift.entity';
import { User } from '../../../user/entities/user.entity';
export declare class OrganizationShiftMapping {
    id: string;
    assignUuid(): void;
    organizationId: string;
    shiftId: string;
    organization: Organization;
    shift: Shift;
    order?: number | null;
    metadata?: Record<string, any>;
    createdByUserId?: string | null;
    createdByUser?: User | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
