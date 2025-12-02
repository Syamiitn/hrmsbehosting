import { Repository, EntityManager } from 'typeorm';
import { OrganizationLeaveTypeMapping } from './entities/organization-leave-type-mapping-entity';
import { CreateOrganizationLeaveTypeMappingDto } from './dto/create-organization-leave-type-mapping.dto';
import { QueryOrganizationLeaveTypeMappingDto } from './dto/query-organization-leave-type-mapping.dto';
import { UpdateOrganizationLeaveTypeMappingDto } from './dto/update-organization-leave-type-mapping.dto';
import { BulkUpsertOrganizationLeaveTypeMappingDto } from './dto/bulk-upsert-organization-leave-type-mapping.dto';
export declare class OrganizationLeaveTypeMappingService {
    private readonly repo;
    private readonly helper;
    constructor(repo: Repository<OrganizationLeaveTypeMapping>);
    create(dto: CreateOrganizationLeaveTypeMappingDto): Promise<OrganizationLeaveTypeMapping>;
    findAll(query?: QueryOrganizationLeaveTypeMappingDto): Promise<OrganizationLeaveTypeMapping[]>;
    findOne(id: string): Promise<OrganizationLeaveTypeMapping>;
    update(id: string, dto: UpdateOrganizationLeaveTypeMappingDto): Promise<OrganizationLeaveTypeMapping>;
    remove(id: string): Promise<void>;
    bulkUpsert(dto: BulkUpsertOrganizationLeaveTypeMappingDto, manager?: EntityManager): Promise<OrganizationLeaveTypeMapping[]>;
}
