import { Repository } from 'typeorm';
import { ExitTask } from './entities/exit-task.entity';
import { CreateExitTaskDto } from './dto/create-exit-task.dto';
import { UpdateExitTaskDto } from './dto/update-exit-task.dto';
import { QueryExitTaskDto } from './dto/query-exit-task.dto';
export declare class ExitTaskService {
    private readonly repo;
    constructor(repo: Repository<ExitTask>);
    private toDate;
    private ensureNoDuplicateOpen;
    create(dto: CreateExitTaskDto): Promise<any>;
    findAll(query?: QueryExitTaskDto): Promise<ExitTask[]>;
    findOne(id: string): Promise<ExitTask>;
    update(id: string, dto: UpdateExitTaskDto): Promise<ExitTask>;
    remove(id: string): Promise<void>;
}
