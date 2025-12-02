import { ExitProcessService } from './exit-process.service';
import { CreateExitProcessDto } from './dto/create-exit-process.dto';
import { UpdateExitProcessDto } from './dto/update-exit-process.dto';
import { QueryExitProcessDto } from './dto/query-exit-process.dto';
export declare class ExitProcessController {
    private readonly service;
    constructor(service: ExitProcessService);
    create(dto: CreateExitProcessDto): Promise<any>;
    findAll(query: QueryExitProcessDto): Promise<import("./entities/exit-process.entity").ExitProcess[]>;
    findOne(id: string): Promise<import("./entities/exit-process.entity").ExitProcess>;
    update(id: string, dto: UpdateExitProcessDto): Promise<import("./entities/exit-process.entity").ExitProcess>;
    remove(id: number): Promise<void>;
}
