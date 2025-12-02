import { CreateOrganizationDepartmentMappingDto } from '../dto/create-organization-department-mapping.dto';
import { UpdateOrganizationDepartmentMappingDto } from '../dto/update-organization-department-mapping.dto';
import { Repository } from 'typeorm';
import { OrganizationDepartmentMapping } from '../entities/organization-department-mapping.entity';
export declare class OrganizationDepartmentMappingHelper {
    private readonly repo;
    constructor(repo: Repository<OrganizationDepartmentMapping>);
    sanitizePayload<T extends CreateOrganizationDepartmentMappingDto | UpdateOrganizationDepartmentMappingDto>(dto: T): T;
    ensureUniquePair(organizationId?: string, departmentId?: string, excludeId?: string): Promise<void>;
}
