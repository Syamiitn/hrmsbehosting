import { Repository } from 'typeorm';
import { OrganizationDepartmentMapping } from './entities/organization-department-mapping.entity';
import { CreateOrganizationDepartmentMappingDto } from './dto/create-organization-department-mapping.dto';
import { UpdateOrganizationDepartmentMappingDto } from './dto/update-organization-department-mapping.dto';
import { QueryOrganizationDepartmentMappingDto } from './dto/query-organization-department-mapping.dto';
import { BulkUpsertOrganizationDepartmentMappingDto } from './dto/bulk-upsert-organization-department-mapping.dto';
export declare class OrganizationDepartmentMappingService {
    private readonly repo;
    private readonly helper;
    constructor(repo: Repository<OrganizationDepartmentMapping>);
    create(dto: CreateOrganizationDepartmentMappingDto): Promise<OrganizationDepartmentMapping>;
    findAll(query?: QueryOrganizationDepartmentMappingDto): Promise<OrganizationDepartmentMapping[]>;
    findOne(id: string): Promise<OrganizationDepartmentMapping>;
    update(id: string, dto: UpdateOrganizationDepartmentMappingDto): Promise<OrganizationDepartmentMapping>;
    remove(id: string): Promise<void>;
    bulkUpsert(dto: BulkUpsertOrganizationDepartmentMappingDto): Promise<OrganizationDepartmentMapping[]>;
}
