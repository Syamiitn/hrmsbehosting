import { Repository } from 'typeorm';
import { OrganizationDesignationMapping } from './entities/organization-designation-mapping.entity';
import { CreateOrganizationDesignationMappingDto } from './dto/create-organization-designation-mapping.dto';
import { UpdateOrganizationDesignationMappingDto } from './dto/update-organization-designation-mapping.dto';
import { QueryOrganizationDesignationMappingDto } from './dto/query-organization-designation-mapping.dto';
import { BulkUpsertOrganizationDesignationMappingDto } from './dto/bulk-upsert-organization-designation-mapping.dto';
export declare class OrganizationDesignationMappingService {
    private readonly repo;
    private readonly helper;
    constructor(repo: Repository<OrganizationDesignationMapping>);
    create(dto: CreateOrganizationDesignationMappingDto): Promise<OrganizationDesignationMapping>;
    findAll(query?: QueryOrganizationDesignationMappingDto): Promise<OrganizationDesignationMapping[]>;
    findOne(id: string): Promise<OrganizationDesignationMapping>;
    update(id: string, dto: UpdateOrganizationDesignationMappingDto): Promise<OrganizationDesignationMapping>;
    remove(id: string): Promise<void>;
    bulkUpsert(dto: BulkUpsertOrganizationDesignationMappingDto): Promise<OrganizationDesignationMapping[]>;
}
