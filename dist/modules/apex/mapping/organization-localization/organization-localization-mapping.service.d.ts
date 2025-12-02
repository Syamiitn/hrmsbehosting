import { Repository } from 'typeorm';
import { OrganizationLocalizationMapping } from './entities/organization-localization-mapping.entity';
import { CreateOrganizationLocalizationMappingDto } from './dto/create-organization-localization-mapping.dto';
import { UpdateOrganizationLocalizationMappingDto } from './dto/update-organization-localization-mapping.dto';
import { QueryOrganizationLocalizationMappingDto } from './dto/query-organization-localization-mapping.dto';
import { BulkUpsertOrganizationLocalizationMappingDto } from './dto/bulk-upsert-organization-localization-mapping.dto';
export declare class OrganizationLocalizationMappingService {
    private readonly repo;
    private readonly helper;
    constructor(repo: Repository<OrganizationLocalizationMapping>);
    create(dto: CreateOrganizationLocalizationMappingDto): Promise<OrganizationLocalizationMapping>;
    findAll(query?: QueryOrganizationLocalizationMappingDto): Promise<OrganizationLocalizationMapping[]>;
    findOne(id: string): Promise<OrganizationLocalizationMapping>;
    update(id: string, dto: UpdateOrganizationLocalizationMappingDto): Promise<OrganizationLocalizationMapping>;
    remove(id: string): Promise<void>;
    bulkUpsert(dto: BulkUpsertOrganizationLocalizationMappingDto): Promise<OrganizationLocalizationMapping[]>;
}
