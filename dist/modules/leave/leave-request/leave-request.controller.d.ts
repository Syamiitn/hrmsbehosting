import { LeaveRequestService } from './leave-request.service';
import { CreateLeaveRequestDto } from './dto/create-leave-request.dto';
import { UpdateLeaveRequestDto } from './dto/update-leave-request.dto';
import { QueryLeaveRequestDto } from './dto/query-leave-request.dto';
import { OverlapResolverService } from './overlap/overlap-resolver.service';
import { OverlapApplyDto } from './overlap/dto/overlap-apply.dto';
export declare class LeaveRequestController {
    private readonly service;
    private readonly overlapResolver;
    constructor(service: LeaveRequestService, overlapResolver: OverlapResolverService);
    create(dto: CreateLeaveRequestDto): Promise<any>;
    getOverlaps(hrId: string): Promise<{
        employeeId: string;
        request: {
            id: any;
            startDate: any;
            endDate: any;
            totalDays: number;
            status: any;
            reason: any;
            isHalfDay: any;
            approvedBy: any;
            approvedAt: any;
            isActive: any;
            createdAt: any;
            updatedAt: any;
            managerId: any;
            hrId: any;
            isManagerApproval: any;
            ishrApproval: any;
            employee: {
                id: any;
                firstName: any;
                lastName: any;
                profilePicUrl: any;
            };
            leaveType: {
                id: any;
                name: any;
                totalDays: any;
                usedDays: any;
                carryforward: any;
            };
        };
    }[]>;
    findAll(query: QueryLeaveRequestDto): Promise<any[]>;
    findOne(id: string): Promise<any>;
    update(id: string, dto: UpdateLeaveRequestDto): Promise<import("./entities/leave-request.entity").LeaveRequest>;
    remove(id: string): Promise<void>;
    getByEmployee(employeeId: string): Promise<{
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
    getByManager(managerId: string, status?: string): Promise<{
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
    previewOverlap(id: string): Promise<{
        original: {
            start: string;
            end: string;
            days: string;
        };
        visualization: import("./overlap/overlap-resolver.service").VisualizationRange[];
        segments: never[];
        deltas: null;
        payroll: never[];
        warnings: never[];
    }>;
    resolveOverlap(id: string, dto: OverlapApplyDto): Promise<{
        success: boolean;
        result: {
            original: {
                start: string;
                end: string;
                days: string;
            };
            segments: {
                start: string;
                end: string;
                days: number;
                hrStep: boolean;
            }[];
            deltas: {
                credit: {
                    type: string;
                    days: number;
                }[];
                debit: {
                    type: string;
                    days: any;
                }[];
            };
            payroll: string[];
            warnings: never[];
            visualization: import("./overlap/overlap-resolver.service").VisualizationRange[];
        } | {
            original: {
                start: string;
                end: string;
                days: string;
            };
            segments: never[];
            deltas: {
                credit: {
                    type: string;
                    days: number;
                }[];
                debit: never[];
            };
            payroll: never[];
            warnings: string[];
            visualization: import("./overlap/overlap-resolver.service").VisualizationRange[];
        };
    }>;
}
