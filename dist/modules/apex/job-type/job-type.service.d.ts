import { Repository } from 'typeorm';
import { JobType } from './entities/job-type.entity';
import { CreateJobTypeDto } from './dto/create-job-type.dto';
import { UpdateJobTypeDto } from './dto/update-job-type.dto';
import { QueryJobTypeDto } from './dto/query-job-type.dto';
import { OrganizationJobTypeMappingService } from '../mapping/organization-job-type/organization-job-type-mapping.service';
export declare class JobTypeService {
    private readonly repo;
    private readonly orgJobMappingService;
    constructor(repo: Repository<JobType>, orgJobMappingService: OrganizationJobTypeMappingService);
    private ensureUniqueCode;
    create(dto: CreateJobTypeDto): Promise<JobType>;
    findAll(query?: QueryJobTypeDto): Promise<JobType[]>;
    findOne(id: string): Promise<JobType>;
    update(id: string, dto: UpdateJobTypeDto): Promise<JobType>;
    remove(id: string): Promise<void>;
}
