import { Repository } from 'typeorm';
import { OrganizationLocalizationMapping } from '../entities/organization-localization-mapping.entity';
import { CreateOrganizationLocalizationMappingDto } from '../dto/create-organization-localization-mapping.dto';
import { UpdateOrganizationLocalizationMappingDto } from '../dto/update-organization-localization-mapping.dto';
type MutableDto = CreateOrganizationLocalizationMappingDto | UpdateOrganizationLocalizationMappingDto;
export declare class OrganizationLocalizationMappingHelper {
    private readonly repo;
    constructor(repo: Repository<OrganizationLocalizationMapping>);
    sanitizePayload<T extends MutableDto>(dto: T): T;
    ensureUniquePair(organizationId?: string, localizationId?: string, excludeId?: string): Promise<void>;
}
export {};
