import { DataSource, Repository } from 'typeorm';
import { LeaveType } from './entities/leave-type.entity';
import { CreateLeaveTypeDto } from './dto/create-leave-type.dto';
import { UpdateLeaveTypeDto } from './dto/update-leave-type.dto';
import { QueryLeaveTypeDto } from './dto/query-leave-type.dto';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { LeaveBalanceListener } from '../leave-balance/listeners/leave-balance.listener';
import { OrganizationLeaveTypeMappingService } from 'src/modules/apex/mapping/organization-leave-type/organization-leave-type-mapping.service';
export declare class LeaveTypeService {
    private readonly OrganizationLeaveTypeMapping;
    private readonly repo;
    private readonly eventEmitter;
    private readonly dataSource;
    private readonly leaveBalanceListener;
    constructor(OrganizationLeaveTypeMapping: OrganizationLeaveTypeMappingService, repo: Repository<LeaveType>, eventEmitter: EventEmitter2, dataSource: DataSource, leaveBalanceListener: LeaveBalanceListener);
    private isDuplicateError;
    private ensureUniqueFields;
    create(dto: CreateLeaveTypeDto): Promise<LeaveType>;
    findAll(query?: QueryLeaveTypeDto): Promise<LeaveType[]>;
    findOne(id: string): Promise<LeaveType>;
    update(id: string, dto: UpdateLeaveTypeDto): Promise<LeaveType>;
    remove(id: string): Promise<void>;
}
