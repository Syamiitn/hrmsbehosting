import { Repository } from 'typeorm';
import { OrganizationJobTypeMapping } from './entities/organization-job-type-mapping.entity';
import { CreateOrganizationJobTypeMappingDto } from './dto/create-organization-job-type-mapping.dto';
import { UpdateOrganizationJobTypeMappingDto } from './dto/update-organization-job-type-mapping.dto';
import { QueryOrganizationJobTypeMappingDto } from './dto/query-organization-job-type-mapping.dto';
import { BulkUpsertOrganizationJobTypeMappingDto } from './dto/bulk-upsert-organization-job-type-mapping.dto';
export declare class OrganizationJobTypeMappingService {
    private readonly repo;
    private readonly helper;
    constructor(repo: Repository<OrganizationJobTypeMapping>);
    create(dto: CreateOrganizationJobTypeMappingDto): Promise<OrganizationJobTypeMapping>;
    findAll(query?: QueryOrganizationJobTypeMappingDto): Promise<OrganizationJobTypeMapping[]>;
    findOne(id: string): Promise<OrganizationJobTypeMapping>;
    update(id: string, dto: UpdateOrganizationJobTypeMappingDto): Promise<OrganizationJobTypeMapping>;
    remove(id: string): Promise<void>;
    bulkUpsert(dto: BulkUpsertOrganizationJobTypeMappingDto): Promise<OrganizationJobTypeMapping[]>;
}
