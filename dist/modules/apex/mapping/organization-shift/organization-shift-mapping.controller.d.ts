import { OrganizationShiftMappingService } from './organization-shift-mapping.service';
import { CreateOrganizationShiftMappingDto } from './dto/create-organization-shift-mapping.dto';
import { UpdateOrganizationShiftMappingDto } from './dto/update-organization-shift-mapping.dto';
import { QueryOrganizationShiftMappingDto } from './dto/query-organization-shift-mapping.dto';
import { BulkUpsertOrganizationShiftMappingDto } from './dto/bulk-upsert-organization-shift-mapping.dto';
export declare class OrganizationShiftMappingController {
    private readonly service;
    constructor(service: OrganizationShiftMappingService);
    create(dto: CreateOrganizationShiftMappingDto): Promise<import("./entities/organization-shift-mapping.entity").OrganizationShiftMapping>;
    bulkUpsert(dto: BulkUpsertOrganizationShiftMappingDto): Promise<import("./entities/organization-shift-mapping.entity").OrganizationShiftMapping[]>;
    findAll(query: QueryOrganizationShiftMappingDto): Promise<import("./entities/organization-shift-mapping.entity").OrganizationShiftMapping[]>;
    findOne(id: string): Promise<import("./entities/organization-shift-mapping.entity").OrganizationShiftMapping>;
    update(id: string, dto: UpdateOrganizationShiftMappingDto): Promise<import("./entities/organization-shift-mapping.entity").OrganizationShiftMapping>;
    remove(id: string): Promise<void>;
}
