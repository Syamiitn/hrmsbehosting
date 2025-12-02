import { LeaveBalance } from './entities/leave-balance.entity';
import { Repository } from 'typeorm';
import { CreateLeaveBalanceDto } from './dto/create-leave-balance.dto';
import { UpdateLeaveBalanceDto } from './dto/update-leave-balance.dto';
import { QueryLeaveBalanceDto } from './dto/query-leave-balance.dto';
import { AdjustLeaveBalanceDto } from './dto/adjust-leave-balance.dto';
import { ConvertLeaveBalanceDto } from './dto/convert-leave-balance.dto';
import { Employee } from 'src/modules/employee/employee/entities/employee.entity';
import { LeaveRequest } from '../leave-request/entities/leave-request.entity';
import { LeaveType } from '../leave-type/entities/leave-type.entity';
export declare class LeaveBalanceService {
    private readonly employeeRepo;
    private readonly repo;
    private readonly leaveRequestRepo;
    private readonly leaveTypeRepo;
    constructor(employeeRepo: Repository<Employee>, repo: Repository<LeaveBalance>, leaveRequestRepo: Repository<LeaveRequest>, leaveTypeRepo: Repository<LeaveType>);
    create(dto: CreateLeaveBalanceDto): Promise<LeaveBalance>;
    find(): Promise<LeaveBalance[]>;
    findAll(query: QueryLeaveBalanceDto): Promise<{
        data: unknown[];
        page: number;
        limit: number;
        totalCount: number;
        hasNextPage: boolean;
    }>;
    findOne(id: string): Promise<LeaveBalance | null>;
    update(dto: UpdateLeaveBalanceDto): Promise<LeaveBalance | null>;
    remove(id: string): Promise<import("typeorm").DeleteResult>;
    adjustBalance(dto: AdjustLeaveBalanceDto): Promise<{
        message: string;
        employeeId: string;
        leaveTypeId: string;
        before: number;
        change: number;
        after: number;
        reason: string;
        reference: string | undefined;
        updatedAt: Date;
        isCompOff: boolean;
        compOffEarnedFrom: Date | null;
    }>;
    convert(dto: ConvertLeaveBalanceDto): Promise<{
        message: string;
        movedDays: number;
        from: LeaveBalance;
        to: LeaveBalance;
        updatedLeaveRequest: LeaveRequest | null;
    }>;
    private getEmployeesUnderManager;
    private getCurrentMonthRange;
    private getTotalAllocatedDays;
    private getMonthlyUsedDays;
    private getMonthlyLeaveTrend;
    getTeamSummary(managerId: string): Promise<{
        leaveUtilization: {
            leaveTypeId: string;
            leaveTypeName: any;
            totalDays: any;
            totalUsedDays: any;
        }[];
        monthlyTrend: {
            month: string;
            value: number;
        }[];
    }>;
}
