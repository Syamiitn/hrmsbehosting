import { Repository } from 'typeorm';
import { OrganizationSettings } from './entities/organization-settings.entity';
import { CreateOrganizationSettingsDto } from './dto/create-organization-settings.dto';
import { UpdateOrganizationSettingsDto } from './dto/update-organization-settings.dto';
import { QueryOrganizationSettingsDto } from './dto/query-organization-settings.dto';
import { Organization } from '../organization/entities/organization.entity';
export declare class OrganizationSettingsService {
    private readonly repo;
    private readonly orgRepo;
    constructor(repo: Repository<OrganizationSettings>, orgRepo: Repository<Organization>);
    private toDate;
    private validateFiscalRange;
    private validateWorkingDays;
    private ensureOrgExists;
    create(dto: CreateOrganizationSettingsDto): Promise<OrganizationSettings>;
    findAll(query: QueryOrganizationSettingsDto): Promise<OrganizationSettings[]>;
    findOne(id: string): Promise<OrganizationSettings>;
    findByOrganizationId(organizationId: string): Promise<OrganizationSettings>;
    update(id: string, dto: UpdateOrganizationSettingsDto): Promise<OrganizationSettings>;
    upsertByOrganizationId(organizationId: string, dto: UpdateOrganizationSettingsDto): Promise<OrganizationSettings>;
    remove(id: string): Promise<void>;
}
