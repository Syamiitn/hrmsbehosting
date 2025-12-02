import { Repository } from 'typeorm';
import { OrganizationPolicyMapping } from '../entities/organization-policy-mapping.entity';
import { CreateOrganizationPolicyMappingDto } from '../dto/create-organization-policy-mapping.dto';
import { UpdateOrganizationPolicyMappingDto } from '../dto/update-organization-policy-mapping.dto';
type MutableDto = CreateOrganizationPolicyMappingDto | UpdateOrganizationPolicyMappingDto;
export declare class OrganizationPolicyMappingHelper {
    private readonly repo;
    constructor(repo: Repository<OrganizationPolicyMapping>);
    sanitizePayload<T extends MutableDto>(dto: T): T;
    ensureUniquePair(organizationId?: string, policyId?: string, excludeId?: string): Promise<void>;
}
export {};
