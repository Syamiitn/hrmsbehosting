import { Repository } from 'typeorm';
import { OrganizationHolidayMapping } from '../entities/organization-holiday-mapping.entity';
import { CreateOrganizationHolidayMappingDto } from '../dto/create-organization-holiday-mapping.dto';
import { UpdateOrganizationHolidayMappingDto } from '../dto/update-organization-holiday-mapping.dto';
type MutableDto = CreateOrganizationHolidayMappingDto | UpdateOrganizationHolidayMappingDto;
export declare class OrganizationHolidayMappingHelper {
    private readonly repo;
    constructor(repo: Repository<OrganizationHolidayMapping>);
    sanitizePayload<T extends MutableDto>(dto: T): T;
    ensureUniquePair(organizationId?: string, holidayId?: string, excludeId?: string): Promise<void>;
}
export {};
