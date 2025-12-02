import { OrganizationDesignationMappingService } from './organization-designation-mapping.service';
import { CreateOrganizationDesignationMappingDto } from './dto/create-organization-designation-mapping.dto';
import { UpdateOrganizationDesignationMappingDto } from './dto/update-organization-designation-mapping.dto';
import { QueryOrganizationDesignationMappingDto } from './dto/query-organization-designation-mapping.dto';
import { BulkUpsertOrganizationDesignationMappingDto } from './dto/bulk-upsert-organization-designation-mapping.dto';
export declare class OrganizationDesignationMappingController {
    private readonly service;
    constructor(service: OrganizationDesignationMappingService);
    create(dto: CreateOrganizationDesignationMappingDto): Promise<import("./entities/organization-designation-mapping.entity").OrganizationDesignationMapping>;
    bulkUpsert(dto: BulkUpsertOrganizationDesignationMappingDto): Promise<import("./entities/organization-designation-mapping.entity").OrganizationDesignationMapping[]>;
    findAll(query: QueryOrganizationDesignationMappingDto): Promise<import("./entities/organization-designation-mapping.entity").OrganizationDesignationMapping[]>;
    findOne(id: string): Promise<import("./entities/organization-designation-mapping.entity").OrganizationDesignationMapping>;
    update(id: string, dto: UpdateOrganizationDesignationMappingDto): Promise<import("./entities/organization-designation-mapping.entity").OrganizationDesignationMapping>;
    remove(id: string): Promise<void>;
}
