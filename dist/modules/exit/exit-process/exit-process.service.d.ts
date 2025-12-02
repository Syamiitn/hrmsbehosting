import { Repository } from 'typeorm';
import { ExitProcess } from './entities/exit-process.entity';
import { CreateExitProcessDto } from './dto/create-exit-process.dto';
import { UpdateExitProcessDto } from './dto/update-exit-process.dto';
import { QueryExitProcessDto } from './dto/query-exit-process.dto';
export declare class ExitProcessService {
    private readonly repo;
    constructor(repo: Repository<ExitProcess>);
    private toDate;
    private validateDates;
    private requiresAllClearances;
    private areClearancesSatisfied;
    private ensureNoOpenForEmployee;
    create(dto: CreateExitProcessDto): Promise<any>;
    findAll(query?: QueryExitProcessDto): Promise<ExitProcess[]>;
    findOne(id: string): Promise<ExitProcess>;
    update(id: string, dto: UpdateExitProcessDto): Promise<ExitProcess>;
    remove(id: number): Promise<void>;
}
