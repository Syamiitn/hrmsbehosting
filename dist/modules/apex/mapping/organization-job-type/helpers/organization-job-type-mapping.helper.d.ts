import { Repository } from 'typeorm';
import { OrganizationJobTypeMapping } from '../entities/organization-job-type-mapping.entity';
import { CreateOrganizationJobTypeMappingDto } from '../dto/create-organization-job-type-mapping.dto';
import { UpdateOrganizationJobTypeMappingDto } from '../dto/update-organization-job-type-mapping.dto';
type MutableDto = CreateOrganizationJobTypeMappingDto | UpdateOrganizationJobTypeMappingDto;
export declare class OrganizationJobTypeMappingHelper {
    private readonly repo;
    constructor(repo: Repository<OrganizationJobTypeMapping>);
    sanitizePayload<T extends MutableDto>(dto: T): T;
    ensureUniquePair(organizationId?: string, jobTypeId?: string, excludeId?: string): Promise<void>;
}
export {};
