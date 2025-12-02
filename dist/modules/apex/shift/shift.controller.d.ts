import { ShiftService } from './shift.service';
import { CreateShiftDto } from './dto/create-shift.dto';
import { UpdateShiftDto } from './dto/update-shift.dto';
import { QueryShiftDto } from './dto/query-shift.dto';
export declare class ShiftController {
    private readonly service;
    constructor(service: ShiftService);
    create(dto: CreateShiftDto): Promise<any>;
    findAll(query: QueryShiftDto): Promise<import("./entities/shift.entity").Shift[]>;
    findOne(id: string): Promise<import("./entities/shift.entity").Shift>;
    update(id: string, dto: UpdateShiftDto): Promise<import("./entities/shift.entity").Shift>;
    remove(id: string): Promise<void>;
}
