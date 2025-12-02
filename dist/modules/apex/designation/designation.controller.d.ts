import { DesignationService } from './designation.service';
import { CreateDesignationDto } from './dto/create-designation.dto';
import { UpdateDesignationDto } from './dto/update-designation.dto';
import { QueryDesignationDto } from './dto/query-designation.dto';
export declare class DesignationController {
    private readonly service;
    constructor(service: DesignationService);
    create(dto: CreateDesignationDto): Promise<any>;
    findAll(query: QueryDesignationDto): Promise<import("./entities/designation.entity").Designation[]>;
    findOne(id: string): Promise<import("./entities/designation.entity").Designation>;
    update(id: string, dto: UpdateDesignationDto): Promise<import("./entities/designation.entity").Designation>;
    remove(id: string): Promise<void>;
}
