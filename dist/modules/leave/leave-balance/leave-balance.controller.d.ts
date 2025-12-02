import { LeaveBalanceService } from './leave-balance.service';
import { CreateLeaveBalanceDto } from './dto/create-leave-balance.dto';
import { UpdateLeaveBalanceDto } from './dto/update-leave-balance.dto';
import { QueryLeaveBalanceDto } from './dto/query-leave-balance.dto';
import { LeaveBalance } from './entities/leave-balance.entity';
import { DataSource } from 'typeorm';
import { AdjustLeaveBalanceDto } from './dto/adjust-leave-balance.dto';
import { ConvertLeaveBalanceDto } from './dto/convert-leave-balance.dto';
export declare class LeaveBalanceController {
    private readonly service;
    private readonly dataSource;
    constructor(service: LeaveBalanceService, dataSource: DataSource);
    create(dto: CreateLeaveBalanceDto): Promise<LeaveBalance>;
    find(): Promise<LeaveBalance[]>;
    findAll(query: QueryLeaveBalanceDto, req: any): Promise<{
        data: unknown[];
        page: number;
        limit: number;
        totalCount: number;
        hasNextPage: boolean;
    }>;
    findOne(id: string): Promise<LeaveBalance | null>;
    update(dto: UpdateLeaveBalanceDto): Promise<LeaveBalance | null>;
    remove(id: string): Promise<import("typeorm").DeleteResult>;
    adjustLeaveBalance(dto: AdjustLeaveBalanceDto): Promise<{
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
    convertLeaveBalance(dto: ConvertLeaveBalanceDto): Promise<{
        message: string;
        movedDays: number;
        from: LeaveBalance;
        to: LeaveBalance;
        updatedLeaveRequest: import("../leave-request/entities/leave-request.entity").LeaveRequest | null;
    }>;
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
