import { OrganizationLeaveTypeMappingService } from './organization-leave-type-mapping.service';
import { BulkUpsertOrganizationLeaveTypeMappingDto } from './dto/bulk-upsert-organization-leave-type-mapping.dto';
import { CreateOrganizationLeaveTypeMappingDto } from './dto/create-organization-leave-type-mapping.dto';
import { UpdateOrganizationLeaveTypeMappingDto } from './dto/update-organization-leave-type-mapping.dto';
import { QueryOrganizationLeaveTypeMappingDto } from './dto/query-organization-leave-type-mapping.dto';
export declare class OrganizationLeaveTypeMappingController {
    private readonly service;
    constructor(service: OrganizationLeaveTypeMappingService);
    create(dto: CreateOrganizationLeaveTypeMappingDto): Promise<import("./entities/organization-leave-type-mapping-entity").OrganizationLeaveTypeMapping>;
    bulkUpsert(dto: BulkUpsertOrganizationLeaveTypeMappingDto): Promise<import("./entities/organization-leave-type-mapping-entity").OrganizationLeaveTypeMapping[]>;
    findAll(query: QueryOrganizationLeaveTypeMappingDto): Promise<import("./entities/organization-leave-type-mapping-entity").OrganizationLeaveTypeMapping[]>;
    findOne(id: string): Promise<import("./entities/organization-leave-type-mapping-entity").OrganizationLeaveTypeMapping>;
    update(id: string, dto: UpdateOrganizationLeaveTypeMappingDto): Promise<import("./entities/organization-leave-type-mapping-entity").OrganizationLeaveTypeMapping>;
    remove(id: string): Promise<void>;
}
