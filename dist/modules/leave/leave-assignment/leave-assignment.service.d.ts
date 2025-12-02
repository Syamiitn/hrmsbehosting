import { Repository } from 'typeorm';
import { LeaveAssignment } from './entities/leave-assignment.entity';
import { CreateLeaveAssignmentDto } from './dto/create-leave-assignment.dto';
import { UpdateLeaveAssignmentDto } from './dto/update-leave-assignment.dto';
import { QueryLeaveAssignmentDto } from './dto/query-leave-assignment.dto';
export declare class LeaveAssignmentService {
    private readonly repo;
    constructor(repo: Repository<LeaveAssignment>);
    private isDuplicateError;
    private toDate;
    private ymd;
    private validateRange;
    private toFixed2;
    private computeBalance;
    private ensureUniquePeriod;
    create(dto: CreateLeaveAssignmentDto): Promise<any>;
    findAll(query?: QueryLeaveAssignmentDto): Promise<LeaveAssignment[]>;
    findOne(id: string): Promise<LeaveAssignment>;
    update(id: string, dto: UpdateLeaveAssignmentDto): Promise<LeaveAssignment>;
    remove(id: string): Promise<void>;
}
