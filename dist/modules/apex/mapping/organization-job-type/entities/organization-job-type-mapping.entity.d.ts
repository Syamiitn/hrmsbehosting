import { Organization } from '../../../organization/entities/organization.entity';
import { JobType } from '../../../job-type/entities/job-type.entity';
import { User } from '../../../user/entities/user.entity';
export declare class OrganizationJobTypeMapping {
    id: string;
    assignUuid(): void;
    organizationId: string;
    jobTypeId: string;
    organization: Organization;
    jobType: JobType;
    order?: number | null;
    metadata?: Record<string, any>;
    createdByUserId?: string | null;
    createdByUser?: User | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
