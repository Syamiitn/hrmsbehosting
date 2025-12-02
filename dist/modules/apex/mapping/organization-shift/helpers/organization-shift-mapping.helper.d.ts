import { Repository } from 'typeorm';
import { OrganizationShiftMapping } from '../entities/organization-shift-mapping.entity';
import { CreateOrganizationShiftMappingDto } from '../dto/create-organization-shift-mapping.dto';
import { UpdateOrganizationShiftMappingDto } from '../dto/update-organization-shift-mapping.dto';
type MutableDto = CreateOrganizationShiftMappingDto | UpdateOrganizationShiftMappingDto;
export declare class OrganizationShiftMappingHelper {
    private readonly repo;
    constructor(repo: Repository<OrganizationShiftMapping>);
    sanitizePayload<T extends MutableDto>(dto: T): T;
    ensureUniquePair(organizationId?: string, shiftId?: string, excludeId?: string): Promise<void>;
}
export {};
