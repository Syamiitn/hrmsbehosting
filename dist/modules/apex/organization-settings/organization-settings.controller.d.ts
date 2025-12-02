import { OrganizationSettingsService } from './organization-settings.service';
import { CreateOrganizationSettingsDto } from './dto/create-organization-settings.dto';
import { UpdateOrganizationSettingsDto } from './dto/update-organization-settings.dto';
import { QueryOrganizationSettingsDto } from './dto/query-organization-settings.dto';
export declare class OrganizationSettingsController {
    private readonly service;
    constructor(service: OrganizationSettingsService);
    createUnderOrg(organizationId: string, dto: Omit<CreateOrganizationSettingsDto, 'organizationId'>): Promise<import("./entities/organization-settings.entity").OrganizationSettings>;
    upsertUnderOrg(organizationId: string, dto: UpdateOrganizationSettingsDto): Promise<import("./entities/organization-settings.entity").OrganizationSettings>;
    getUnderOrg(organizationId: string): Promise<import("./entities/organization-settings.entity").OrganizationSettings>;
    create(dto: CreateOrganizationSettingsDto): Promise<import("./entities/organization-settings.entity").OrganizationSettings>;
    findAll(query: QueryOrganizationSettingsDto): Promise<import("./entities/organization-settings.entity").OrganizationSettings[]>;
    findOne(id: string): Promise<import("./entities/organization-settings.entity").OrganizationSettings>;
    update(id: string, dto: UpdateOrganizationSettingsDto): Promise<import("./entities/organization-settings.entity").OrganizationSettings>;
    remove(id: string): Promise<void>;
}
