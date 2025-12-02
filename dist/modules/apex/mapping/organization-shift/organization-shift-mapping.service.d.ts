import { Repository } from 'typeorm';
import { OrganizationShiftMapping } from './entities/organization-shift-mapping.entity';
import { CreateOrganizationShiftMappingDto } from './dto/create-organization-shift-mapping.dto';
import { UpdateOrganizationShiftMappingDto } from './dto/update-organization-shift-mapping.dto';
import { QueryOrganizationShiftMappingDto } from './dto/query-organization-shift-mapping.dto';
import { BulkUpsertOrganizationShiftMappingDto } from './dto/bulk-upsert-organization-shift-mapping.dto';
export declare class OrganizationShiftMappingService {
    private readonly repo;
    private readonly helper;
    constructor(repo: Repository<OrganizationShiftMapping>);
    create(dto: CreateOrganizationShiftMappingDto): Promise<OrganizationShiftMapping>;
    findAll(query?: QueryOrganizationShiftMappingDto): Promise<OrganizationShiftMapping[]>;
    findOne(id: string): Promise<OrganizationShiftMapping>;
    update(id: string, dto: UpdateOrganizationShiftMappingDto): Promise<OrganizationShiftMapping>;
    remove(id: string): Promise<void>;
    bulkUpsert(dto: BulkUpsertOrganizationShiftMappingDto): Promise<OrganizationShiftMapping[]>;
}
