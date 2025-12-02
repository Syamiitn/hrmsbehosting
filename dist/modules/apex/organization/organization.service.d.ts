import { Repository } from 'typeorm';
import { Organization } from './entities/organization.entity';
import { CreateOrganizationDto } from './dto/create-organization.dto';
import { UpdateOrganizationDto } from './dto/update-organization.dto';
import { QueryOrganizationDto } from './dto/query-organization.dto';
export declare class OrganizationService {
    private readonly repo;
    constructor(repo: Repository<Organization>);
    private ensureUniqueCode;
    private findExisting;
    private assertGroupValid;
    create(dto: CreateOrganizationDto): Promise<Organization>;
    findAll(query: QueryOrganizationDto): Promise<Organization[]>;
    findOne(id: string): Promise<Organization>;
    update(id: string, dto: UpdateOrganizationDto): Promise<Organization>;
    remove(id: string): Promise<void>;
}
