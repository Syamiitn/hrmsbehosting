import { Repository } from 'typeorm';
import { ExitChecklistMaster } from './entities/exit-checklist-master.entity';
import { CreateExitChecklistMasterDto } from './dto/create-exit-checklist-master.dto';
import { UpdateExitChecklistMasterDto } from './dto/update-exit-checklist-master.dto';
import { QueryExitChecklistMasterDto } from './dto/query-exit-checklist-master.dto';
export declare class ExitChecklistMasterService {
    private readonly repo;
    constructor(repo: Repository<ExitChecklistMaster>);
    private isDuplicateError;
    private ensureUniqueFields;
    create(dto: CreateExitChecklistMasterDto): Promise<any>;
    findAll(query?: QueryExitChecklistMasterDto): Promise<ExitChecklistMaster[]>;
    findOne(id: string): Promise<ExitChecklistMaster>;
    update(id: string, dto: UpdateExitChecklistMasterDto): Promise<ExitChecklistMaster>;
    remove(id: string): Promise<void>;
}
