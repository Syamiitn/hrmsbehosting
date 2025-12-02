import { Repository } from 'typeorm';
import { Designation } from './entities/designation.entity';
import { CreateDesignationDto } from './dto/create-designation.dto';
import { UpdateDesignationDto } from './dto/update-designation.dto';
import { QueryDesignationDto } from './dto/query-designation.dto';
import { OrganizationDesignationMappingService } from '../mapping/organization-designation/organization-designation-mapping.service';
export declare class DesignationService {
    private readonly repo;
    private readonly orgDisgnMappingService;
    constructor(repo: Repository<Designation>, orgDisgnMappingService: OrganizationDesignationMappingService);
    private isDuplicateError;
    private ensureUniqueFields;
    create(dto: CreateDesignationDto): Promise<any>;
    findAll(query?: QueryDesignationDto): Promise<Designation[]>;
    findOne(id: string): Promise<Designation>;
    update(id: string, dto: UpdateDesignationDto): Promise<Designation>;
    remove(id: string): Promise<void>;
}
