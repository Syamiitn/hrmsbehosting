import { Organization } from '../../../organization/entities/organization.entity';
import { LeaveType } from 'src/modules/leave/leave-type/entities/leave-type.entity';
import { User } from '../../../user/entities/user.entity';
export declare class OrganizationLeaveTypeMapping {
    id: string;
    assignUuid(): void;
    organizationId: string;
    leaveTypeId: string;
    organization: Organization;
    leaveType: LeaveType;
    order?: number | null;
    metadata?: Record<string, any>;
    createdByUserId?: string | null;
    createdByUser?: User | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
