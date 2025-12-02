import { Repository } from 'typeorm';
import { LeaveRequest } from './entities/leave-request.entity';
import { CreateLeaveRequestDto } from './dto/create-leave-request.dto';
import { UpdateLeaveRequestDto } from './dto/update-leave-request.dto';
import { QueryLeaveRequestDto } from './dto/query-leave-request.dto';
import { EmployeeJobDetails } from 'src/modules/employee/employee-job-details/entities/employee-job-details.entity';
import { LeaveBalance } from '../leave-balance/entities/leave-balance.entity';
import { Employee } from 'src/modules/employee/employee/entities/employee.entity';
import { ConfigService } from '@nestjs/config';
export declare class LeaveRequestService {
    private readonly config;
    private readonly repo;
    private readonly jobDetailsRepo;
    private readonly employeeRepo;
    private readonly leaveBalanceRepo;
    constructor(config: ConfigService, repo: Repository<LeaveRequest>, jobDetailsRepo: Repository<EmployeeJobDetails>, employeeRepo: Repository<Employee>, leaveBalanceRepo: Repository<LeaveBalance>);
    private toDate;
    private toFixed2;
    private inclusiveDays;
    private validateRange;
    private computeTotalDays;
    private ensureNoOverlap;
    create(dto: CreateLeaveRequestDto): Promise<any>;
    findAll(query: QueryLeaveRequestDto): Promise<any[]>;
    findOne(id: string): Promise<any>;
    update(id: string, dto: UpdateLeaveRequestDto): Promise<LeaveRequest>;
    remove(id: string): Promise<void>;
    findByEmployeeId(employeeId: string): Promise<{
        id: any;
        employeeId: any;
        startDate: any;
        endDate: any;
        totalDays: any;
        status: any;
        reason: any;
        isHalfDay: any;
        approvedBy: any;
        approvedAt: any;
        isActive: any;
        createdAt: any;
        updatedAt: any;
        employee: {
            firstName: any;
            lastName: any;
            profilePicUrl: any;
        };
        leaveType: {
            name: any;
        };
    }[]>;
    findByManagerId(managerId: string, status?: string): Promise<{
        id: any;
        employeeId: any;
        startDate: any;
        endDate: any;
        totalDays: any;
        status: any;
        reason: any;
        isHalfDay: any;
        approvedBy: any;
        approvedAt: any;
        isActive: any;
        createdAt: any;
        updatedAt: any;
        employee: {
            firstName: any;
            lastName: any;
            profilePicUrl: any;
        };
        leaveType: {
            name: any;
        };
    }[]>;
}
