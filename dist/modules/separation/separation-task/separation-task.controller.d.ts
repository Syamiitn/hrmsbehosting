import { SeparationTaskService } from './separation-task.service';
import { CreateSeparationTaskDto } from './dto/create-separation-task.dto';
import { UpdateSeparationTaskDto } from './dto/update-separation-task.dto';
import { QuerySeparationTaskDto } from './dto/query-separation-task.dto';
export declare class SeparationTaskController {
    private readonly service;
    constructor(service: SeparationTaskService);
    createUnderSeparation(separationId: string, dto: Omit<CreateSeparationTaskDto, 'separationId'>): Promise<import("./entities/separation-task.entity").SeparationTask>;
    create(dto: CreateSeparationTaskDto): Promise<import("./entities/separation-task.entity").SeparationTask>;
    findAllUnderSeparation(separationId: string, query: QuerySeparationTaskDto): Promise<import("./entities/separation-task.entity").SeparationTask[]>;
    findAll(query: QuerySeparationTaskDto): Promise<import("./entities/separation-task.entity").SeparationTask[]>;
    findOneUnderSeparation(id: string): Promise<import("./entities/separation-task.entity").SeparationTask>;
    findOne(id: string): Promise<import("./entities/separation-task.entity").SeparationTask>;
    updateUnderSeparation(separationId: string, id: string, dto: UpdateSeparationTaskDto): Promise<import("./entities/separation-task.entity").SeparationTask>;
    update(id: string, dto: UpdateSeparationTaskDto): Promise<import("./entities/separation-task.entity").SeparationTask>;
    removeUnderSeparation(id: string): Promise<void>;
    remove(id: string): Promise<void>;
    complete(id: string, completedBy?: number): Promise<import("./entities/separation-task.entity").SeparationTask>;
}
