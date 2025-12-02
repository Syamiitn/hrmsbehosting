import { LeaveTypeService } from './leave-type.service';
import { CreateLeaveTypeDto } from './dto/create-leave-type.dto';
import { UpdateLeaveTypeDto } from './dto/update-leave-type.dto';
import { QueryLeaveTypeDto } from './dto/query-leave-type.dto';
export declare class LeaveTypeController {
    private readonly service;
    constructor(service: LeaveTypeService);
    create(dto: CreateLeaveTypeDto): Promise<import("./entities/leave-type.entity").LeaveType>;
    findAll(query: QueryLeaveTypeDto): Promise<import("./entities/leave-type.entity").LeaveType[]>;
    findOne(id: string): Promise<import("./entities/leave-type.entity").LeaveType>;
    update(id: string, dto: UpdateLeaveTypeDto): Promise<import("./entities/leave-type.entity").LeaveType>;
    remove(id: string): Promise<void>;
}
