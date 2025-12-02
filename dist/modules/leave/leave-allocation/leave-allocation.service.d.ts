import { Repository } from 'typeorm';
import { LeaveAllocation } from './entities/leave-allocation.entity';
import { CreateLeaveAllocationDto } from './dto/create-leave-allocation.dto';
import { UpdateLeaveAllocationDto } from './dto/update-leave-allocation.dto';
import { QueryLeaveAllocationDto } from './dto/query-leave-allocation.dto';
export declare class LeaveAllocationService {
    private readonly repo;
    constructor(repo: Repository<LeaveAllocation>);
    private isDuplicateError;
    private toFixed2;
    create(dto: CreateLeaveAllocationDto): Promise<any>;
    findAll(query?: QueryLeaveAllocationDto): Promise<LeaveAllocation[]>;
    findOne(id: string): Promise<LeaveAllocation>;
    update(id: string, dto: UpdateLeaveAllocationDto): Promise<LeaveAllocation>;
    remove(id: string): Promise<void>;
}
