import { OrganizationJobTypeMappingService } from './organization-job-type-mapping.service';
import { CreateOrganizationJobTypeMappingDto } from './dto/create-organization-job-type-mapping.dto';
import { UpdateOrganizationJobTypeMappingDto } from './dto/update-organization-job-type-mapping.dto';
import { QueryOrganizationJobTypeMappingDto } from './dto/query-organization-job-type-mapping.dto';
import { BulkUpsertOrganizationJobTypeMappingDto } from './dto/bulk-upsert-organization-job-type-mapping.dto';
export declare class OrganizationJobTypeMappingController {
    private readonly service;
    constructor(service: OrganizationJobTypeMappingService);
    create(dto: CreateOrganizationJobTypeMappingDto): Promise<import("./entities/organization-job-type-mapping.entity").OrganizationJobTypeMapping>;
    bulkUpsert(dto: BulkUpsertOrganizationJobTypeMappingDto): Promise<import("./entities/organization-job-type-mapping.entity").OrganizationJobTypeMapping[]>;
    findAll(query: QueryOrganizationJobTypeMappingDto): Promise<import("./entities/organization-job-type-mapping.entity").OrganizationJobTypeMapping[]>;
    findOne(id: string): Promise<import("./entities/organization-job-type-mapping.entity").OrganizationJobTypeMapping>;
    update(id: string, dto: UpdateOrganizationJobTypeMappingDto): Promise<import("./entities/organization-job-type-mapping.entity").OrganizationJobTypeMapping>;
    remove(id: string): Promise<void>;
}
