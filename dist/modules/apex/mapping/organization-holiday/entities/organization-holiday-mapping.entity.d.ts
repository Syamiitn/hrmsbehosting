import { Organization } from '../../../organization/entities/organization.entity';
import { Holiday } from '../../../holiday/entities/holiday.entity';
import { User } from '../../../user/entities/user.entity';
export declare class OrganizationHolidayMapping {
    id: string;
    assignUuid(): void;
    organizationId: string;
    holidayId: string;
    organization: Organization;
    holiday: Holiday;
    order?: number | null;
    metadata?: Record<string, any>;
    createdByUserId?: string | null;
    createdByUser?: User | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
