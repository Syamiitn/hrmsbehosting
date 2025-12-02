import { JobTypeService } from './job-type.service';
import { CreateJobTypeDto } from './dto/create-job-type.dto';
import { UpdateJobTypeDto } from './dto/update-job-type.dto';
import { QueryJobTypeDto } from './dto/query-job-type.dto';
export declare class JobTypeController {
    private readonly service;
    constructor(service: JobTypeService);
    create(dto: CreateJobTypeDto): Promise<import("./entities/job-type.entity").JobType>;
    findAll(query: QueryJobTypeDto): Promise<import("./entities/job-type.entity").JobType[]>;
    findOne(id: string): Promise<import("./entities/job-type.entity").JobType>;
    update(id: string, dto: UpdateJobTypeDto): Promise<import("./entities/job-type.entity").JobType>;
    remove(id: string): Promise<void>;
}
