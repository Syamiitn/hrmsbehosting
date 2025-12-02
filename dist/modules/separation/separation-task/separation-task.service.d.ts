import { Repository } from 'typeorm';
import { Separation } from '../separation/entities/separation.entity';
import { SeparationTask } from './entities/separation-task.entity';
import { CreateSeparationTaskDto } from './dto/create-separation-task.dto';
import { UpdateSeparationTaskDto } from './dto/update-separation-task.dto';
import { QuerySeparationTaskDto } from './dto/query-separation-task.dto';
export declare class SeparationTaskService {
    private readonly repo;
    private readonly sepRepo;
    constructor(repo: Repository<SeparationTask>, sepRepo: Repository<Separation>);
    private toDate;
    private ensureSeparationExists;
    private validateDueWithinSeparation;
    create(dto: CreateSeparationTaskDto): Promise<SeparationTask>;
    findAll(query: QuerySeparationTaskDto): Promise<SeparationTask[]>;
    findOne(id: string): Promise<SeparationTask>;
    update(id: string, dto: UpdateSeparationTaskDto): Promise<SeparationTask>;
    remove(id: string): Promise<void>;
    complete(id: string, completedBy?: number): Promise<SeparationTask>;
}
