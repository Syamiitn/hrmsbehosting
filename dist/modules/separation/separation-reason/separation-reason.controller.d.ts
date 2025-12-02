import { SeparationReasonService } from './separation-reason.service';
import { CreateSeparationReasonDto } from './dto/create-separation-reason.dto';
import { UpdateSeparationReasonDto } from './dto/update-separation-reason.dto';
import { QuerySeparationReasonDto } from './dto/query-separation-reason.dto';
export declare class SeparationReasonController {
    private readonly service;
    constructor(service: SeparationReasonService);
    create(dto: CreateSeparationReasonDto): Promise<import("./entities/separation-reason.entity").SeparationReason>;
    findAll(query: QuerySeparationReasonDto): Promise<import("./entities/separation-reason.entity").SeparationReason[]>;
    findOne(id: string): Promise<import("./entities/separation-reason.entity").SeparationReason>;
    update(id: string, dto: UpdateSeparationReasonDto): Promise<import("./entities/separation-reason.entity").SeparationReason>;
    remove(id: string): Promise<void>;
}
