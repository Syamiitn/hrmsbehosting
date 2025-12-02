import { LeaveAllocationService } from './leave-allocation.service';
import { CreateLeaveAllocationDto } from './dto/create-leave-allocation.dto';
import { UpdateLeaveAllocationDto } from './dto/update-leave-allocation.dto';
import { QueryLeaveAllocationDto } from './dto/query-leave-allocation.dto';
export declare class LeaveAllocationController {
    private readonly service;
    constructor(service: LeaveAllocationService);
    create(dto: CreateLeaveAllocationDto): Promise<any>;
    findAll(query: QueryLeaveAllocationDto): Promise<import("./entities/leave-allocation.entity").LeaveAllocation[]>;
    findOne(id: string): Promise<import("./entities/leave-allocation.entity").LeaveAllocation>;
    update(id: string, dto: UpdateLeaveAllocationDto): Promise<import("./entities/leave-allocation.entity").LeaveAllocation>;
    remove(id: string): Promise<void>;
}
