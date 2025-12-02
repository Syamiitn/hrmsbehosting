import { Repository } from 'typeorm';
import { OrganizationDesignationMapping } from '../entities/organization-designation-mapping.entity';
import { CreateOrganizationDesignationMappingDto } from '../dto/create-organization-designation-mapping.dto';
import { UpdateOrganizationDesignationMappingDto } from '../dto/update-organization-designation-mapping.dto';
export declare class OrganizationDesignationMappingHelper {
    private readonly repo;
    constructor(repo: Repository<OrganizationDesignationMapping>);
    sanitizePayload<T extends CreateOrganizationDesignationMappingDto | UpdateOrganizationDesignationMappingDto>(dto: T): T;
    ensureUniquePair(organizationId?: string, designationId?: string, excludeId?: string): Promise<void>;
}
