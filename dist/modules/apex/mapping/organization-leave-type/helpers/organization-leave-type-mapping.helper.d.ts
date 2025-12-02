import { Repository } from 'typeorm';
import { OrganizationLeaveTypeMapping } from '../entities/organization-leave-type-mapping-entity';
import { CreateOrganizationLeaveTypeMappingDto } from '../dto/create-organization-leave-type-mapping.dto';
import { UpdateOrganizationLeaveTypeMappingDto } from '../dto/update-organization-leave-type-mapping.dto';
type MutableDto = CreateOrganizationLeaveTypeMappingDto | UpdateOrganizationLeaveTypeMappingDto;
export declare class OrganizationLeaveTypeMappingHelper {
    private readonly repo;
    constructor(repo: Repository<OrganizationLeaveTypeMapping>);
    sanitizePayload<T extends MutableDto>(dto: T): T;
    ensureUniquePair(organizationId?: string, leaveTypeId?: string, excludeId?: string): Promise<void>;
}
export {};
