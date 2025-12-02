import { LeaveAssignmentService } from './leave-assignment.service';
import { CreateLeaveAssignmentDto } from './dto/create-leave-assignment.dto';
import { UpdateLeaveAssignmentDto } from './dto/update-leave-assignment.dto';
import { QueryLeaveAssignmentDto } from './dto/query-leave-assignment.dto';
export declare class LeaveAssignmentController {
    private readonly service;
    constructor(service: LeaveAssignmentService);
    create(dto: CreateLeaveAssignmentDto): Promise<any>;
    findAll(query: QueryLeaveAssignmentDto): Promise<import("./entities/leave-assignment.entity").LeaveAssignment[]>;
    findOne(id: string): Promise<import("./entities/leave-assignment.entity").LeaveAssignment>;
    update(id: string, dto: UpdateLeaveAssignmentDto): Promise<import("./entities/leave-assignment.entity").LeaveAssignment>;
    remove(id: string): Promise<void>;
}
