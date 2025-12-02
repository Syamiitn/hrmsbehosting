import { OrganizationLocalizationMappingService } from './organization-localization-mapping.service';
import { CreateOrganizationLocalizationMappingDto } from './dto/create-organization-localization-mapping.dto';
import { UpdateOrganizationLocalizationMappingDto } from './dto/update-organization-localization-mapping.dto';
import { QueryOrganizationLocalizationMappingDto } from './dto/query-organization-localization-mapping.dto';
import { BulkUpsertOrganizationLocalizationMappingDto } from './dto/bulk-upsert-organization-localization-mapping.dto';
export declare class OrganizationLocalizationMappingController {
    private readonly service;
    constructor(service: OrganizationLocalizationMappingService);
    create(dto: CreateOrganizationLocalizationMappingDto): Promise<import("./entities/organization-localization-mapping.entity").OrganizationLocalizationMapping>;
    bulkUpsert(dto: BulkUpsertOrganizationLocalizationMappingDto): Promise<import("./entities/organization-localization-mapping.entity").OrganizationLocalizationMapping[]>;
    findAll(query: QueryOrganizationLocalizationMappingDto): Promise<import("./entities/organization-localization-mapping.entity").OrganizationLocalizationMapping[]>;
    findOne(id: string): Promise<import("./entities/organization-localization-mapping.entity").OrganizationLocalizationMapping>;
    update(id: string, dto: UpdateOrganizationLocalizationMappingDto): Promise<import("./entities/organization-localization-mapping.entity").OrganizationLocalizationMapping>;
    remove(id: string): Promise<void>;
}
