import { Repository } from 'typeorm';
import { OrganizationHolidayMapping } from './entities/organization-holiday-mapping.entity';
import { CreateOrganizationHolidayMappingDto } from './dto/create-organization-holiday-mapping.dto';
import { UpdateOrganizationHolidayMappingDto } from './dto/update-organization-holiday-mapping.dto';
import { QueryOrganizationHolidayMappingDto } from './dto/query-organization-holiday-mapping.dto';
import { BulkUpsertOrganizationHolidayMappingDto } from './dto/bulk-upsert-organization-holiday-mapping.dto';
export declare class OrganizationHolidayMappingService {
    private readonly repo;
    private readonly helper;
    constructor(repo: Repository<OrganizationHolidayMapping>);
    create(dto: CreateOrganizationHolidayMappingDto): Promise<OrganizationHolidayMapping>;
    findAll(query?: QueryOrganizationHolidayMappingDto): Promise<OrganizationHolidayMapping[]>;
    findOne(id: string): Promise<OrganizationHolidayMapping>;
    update(id: string, dto: UpdateOrganizationHolidayMappingDto): Promise<OrganizationHolidayMapping>;
    remove(id: string): Promise<void>;
    bulkUpsert(dto: BulkUpsertOrganizationHolidayMappingDto): Promise<OrganizationHolidayMapping[]>;
}
