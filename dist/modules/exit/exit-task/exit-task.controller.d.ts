import { ExitTaskService } from './exit-task.service';
import { CreateExitTaskDto } from './dto/create-exit-task.dto';
import { UpdateExitTaskDto } from './dto/update-exit-task.dto';
import { QueryExitTaskDto } from './dto/query-exit-task.dto';
export declare class ExitTaskController {
    private readonly service;
    constructor(service: ExitTaskService);
    create(dto: CreateExitTaskDto): Promise<any>;
    findAll(query: QueryExitTaskDto): Promise<import("./entities/exit-task.entity").ExitTask[]>;
    findOne(id: string): Promise<import("./entities/exit-task.entity").ExitTask>;
    update(id: string, dto: UpdateExitTaskDto): Promise<import("./entities/exit-task.entity").ExitTask>;
    remove(id: string): Promise<void>;
}
