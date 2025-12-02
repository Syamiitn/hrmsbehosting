import { OrganizationDepartmentMappingService } from './organization-department-mapping.service';
import { CreateOrganizationDepartmentMappingDto } from './dto/create-organization-department-mapping.dto';
import { UpdateOrganizationDepartmentMappingDto } from './dto/update-organization-department-mapping.dto';
import { QueryOrganizationDepartmentMappingDto } from './dto/query-organization-department-mapping.dto';
import { BulkUpsertOrganizationDepartmentMappingDto } from './dto/bulk-upsert-organization-department-mapping.dto';
export declare class OrganizationDepartmentMappingController {
    private readonly service;
    constructor(service: OrganizationDepartmentMappingService);
    create(dto: CreateOrganizationDepartmentMappingDto): Promise<import("./entities/organization-department-mapping.entity").OrganizationDepartmentMapping>;
    bulkUpsert(dto: BulkUpsertOrganizationDepartmentMappingDto): Promise<import("./entities/organization-department-mapping.entity").OrganizationDepartmentMapping[]>;
    findAll(query: QueryOrganizationDepartmentMappingDto): Promise<import("./entities/organization-department-mapping.entity").OrganizationDepartmentMapping[]>;
    findOne(id: string): Promise<import("./entities/organization-department-mapping.entity").OrganizationDepartmentMapping>;
    update(id: string, dto: UpdateOrganizationDepartmentMappingDto): Promise<import("./entities/organization-department-mapping.entity").OrganizationDepartmentMapping>;
    remove(id: string): Promise<void>;
}
