import { OrganizationService } from './organization.service';
import { CreateOrganizationDto } from './dto/create-organization.dto';
import { UpdateOrganizationDto } from './dto/update-organization.dto';
import { QueryOrganizationDto } from './dto/query-organization.dto';
export declare class OrganizationController {
    private readonly service;
    constructor(service: OrganizationService);
    create(dto: CreateOrganizationDto): Promise<import("./entities/organization.entity").Organization>;
    findAll(query: QueryOrganizationDto): Promise<import("./entities/organization.entity").Organization[]>;
    findOne(id: string): Promise<import("./entities/organization.entity").Organization>;
    update(id: string, dto: UpdateOrganizationDto): Promise<import("./entities/organization.entity").Organization>;
    remove(id: string): Promise<void>;
}
