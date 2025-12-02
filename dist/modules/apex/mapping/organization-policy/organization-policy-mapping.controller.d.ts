import { OrganizationPolicyMappingService } from './organization-policy-mapping.service';
import { CreateOrganizationPolicyMappingDto } from './dto/create-organization-policy-mapping.dto';
import { UpdateOrganizationPolicyMappingDto } from './dto/update-organization-policy-mapping.dto';
import { QueryOrganizationPolicyMappingDto } from './dto/query-organization-policy-mapping.dto';
import { BulkUpsertOrganizationPolicyMappingDto } from './dto/bulk-upsert-organization-policy-mapping.dto';
export declare class OrganizationPolicyMappingController {
    private readonly service;
    constructor(service: OrganizationPolicyMappingService);
    create(dto: CreateOrganizationPolicyMappingDto): Promise<import("./entities/organization-policy-mapping.entity").OrganizationPolicyMapping>;
    bulkUpsert(dto: BulkUpsertOrganizationPolicyMappingDto): Promise<import("./entities/organization-policy-mapping.entity").OrganizationPolicyMapping[]>;
    findAll(query: QueryOrganizationPolicyMappingDto): Promise<import("./entities/organization-policy-mapping.entity").OrganizationPolicyMapping[]>;
    findOne(id: string): Promise<import("./entities/organization-policy-mapping.entity").OrganizationPolicyMapping>;
    update(id: string, dto: UpdateOrganizationPolicyMappingDto): Promise<import("./entities/organization-policy-mapping.entity").OrganizationPolicyMapping>;
    remove(id: string): Promise<void>;
}
