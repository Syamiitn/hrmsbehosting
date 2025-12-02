import { Repository } from 'typeorm';
import { OrganizationPolicyMapping } from './entities/organization-policy-mapping.entity';
import { CreateOrganizationPolicyMappingDto } from './dto/create-organization-policy-mapping.dto';
import { UpdateOrganizationPolicyMappingDto } from './dto/update-organization-policy-mapping.dto';
import { QueryOrganizationPolicyMappingDto } from './dto/query-organization-policy-mapping.dto';
import { BulkUpsertOrganizationPolicyMappingDto } from './dto/bulk-upsert-organization-policy-mapping.dto';
export declare class OrganizationPolicyMappingService {
    private readonly repo;
    private readonly helper;
    constructor(repo: Repository<OrganizationPolicyMapping>);
    create(dto: CreateOrganizationPolicyMappingDto): Promise<OrganizationPolicyMapping>;
    findAll(query?: QueryOrganizationPolicyMappingDto): Promise<OrganizationPolicyMapping[]>;
    findOne(id: string): Promise<OrganizationPolicyMapping>;
    update(id: string, dto: UpdateOrganizationPolicyMappingDto): Promise<OrganizationPolicyMapping>;
    remove(id: string): Promise<void>;
    bulkUpsert(dto: BulkUpsertOrganizationPolicyMappingDto): Promise<OrganizationPolicyMapping[]>;
}
