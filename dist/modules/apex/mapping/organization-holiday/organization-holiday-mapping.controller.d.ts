import { OrganizationHolidayMappingService } from './organization-holiday-mapping.service';
import { CreateOrganizationHolidayMappingDto } from './dto/create-organization-holiday-mapping.dto';
import { UpdateOrganizationHolidayMappingDto } from './dto/update-organization-holiday-mapping.dto';
import { QueryOrganizationHolidayMappingDto } from './dto/query-organization-holiday-mapping.dto';
import { BulkUpsertOrganizationHolidayMappingDto } from './dto/bulk-upsert-organization-holiday-mapping.dto';
export declare class OrganizationHolidayMappingController {
    private readonly service;
    constructor(service: OrganizationHolidayMappingService);
    create(dto: CreateOrganizationHolidayMappingDto): Promise<import("./entities/organization-holiday-mapping.entity").OrganizationHolidayMapping>;
    bulkUpsert(dto: BulkUpsertOrganizationHolidayMappingDto): Promise<import("./entities/organization-holiday-mapping.entity").OrganizationHolidayMapping[]>;
    findAll(query: QueryOrganizationHolidayMappingDto): Promise<import("./entities/organization-holiday-mapping.entity").OrganizationHolidayMapping[]>;
    findOne(id: string): Promise<import("./entities/organization-holiday-mapping.entity").OrganizationHolidayMapping>;
    update(id: string, dto: UpdateOrganizationHolidayMappingDto): Promise<import("./entities/organization-holiday-mapping.entity").OrganizationHolidayMapping>;
    remove(id: string): Promise<void>;
}
