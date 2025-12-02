import { ExitChecklistMasterService } from './exit-checklist-master.service';
import { CreateExitChecklistMasterDto } from './dto/create-exit-checklist-master.dto';
import { UpdateExitChecklistMasterDto } from './dto/update-exit-checklist-master.dto';
import { QueryExitChecklistMasterDto } from './dto/query-exit-checklist-master.dto';
export declare class ExitChecklistMasterController {
    private readonly service;
    constructor(service: ExitChecklistMasterService);
    create(dto: CreateExitChecklistMasterDto): Promise<any>;
    findAll(query: QueryExitChecklistMasterDto): Promise<import("./entities/exit-checklist-master.entity").ExitChecklistMaster[]>;
    findOne(id: string): Promise<import("./entities/exit-checklist-master.entity").ExitChecklistMaster>;
    update(id: string, dto: UpdateExitChecklistMasterDto): Promise<import("./entities/exit-checklist-master.entity").ExitChecklistMaster>;
    remove(id: string): Promise<void>;
}
