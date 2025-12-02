import { Organization } from '../../../organization/entities/organization.entity';
import { Department } from '../../../department/entities/department.entity';
import { User } from '../../../user/entities/user.entity';
export declare class OrganizationDepartmentMapping {
    id: string;
    assignUuid(): void;
    organizationId: string;
    departmentId: string;
    organization: Organization;
    department: Department;
    order?: number | null;
    metadata?: Record<string, any>;
    createdByUserId?: string | null;
    createdByUser?: User | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
