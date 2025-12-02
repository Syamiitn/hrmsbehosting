import { SeparationService } from './separation.service';
import { CreateSeparationDto } from './dto/create-separation.dto';
import { UpdateSeparationDto } from './dto/update-separation.dto';
import { QuerySeparationDto } from './dto/query-separation.dto';
export declare class SeparationController {
    private readonly service;
    constructor(service: SeparationService);
    create(dto: CreateSeparationDto): Promise<import("./entities/separation.entity").Separation>;
    findAll(query: QuerySeparationDto): Promise<import("./entities/separation.entity").Separation[]>;
    findOne(id: string): Promise<import("./entities/separation.entity").Separation>;
    update(id: string, dto: UpdateSeparationDto): Promise<import("./entities/separation.entity").Separation>;
    remove(id: string): Promise<void>;
}
