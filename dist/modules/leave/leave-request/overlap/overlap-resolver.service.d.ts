import { Repository, DataSource } from 'typeorm';
import { LeaveRequest } from '../entities/leave-request.entity';
import { LeaveBalance } from '../../leave-balance/entities/leave-balance.entity';
import { OverlapApplyDto } from './dto/overlap-apply.dto';
export interface OverlapPair {
    employeeId: string;
    requests: LeaveRequest[];
}
export interface VisualizationRange {
    startDate: string;
    endDate: string;
}
export declare class OverlapResolverService {
    private readonly leaveRepo;
    private readonly leaveBalanceRepo;
    private readonly dataSource;
    constructor(leaveRepo: Repository<LeaveRequest>, leaveBalanceRepo: Repository<LeaveBalance>, dataSource: DataSource);
    findOverlappingRequests(hrId?: string): Promise<{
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
    private findConflicts;
    private buildVisualization;
    private buildSegments;
    private previewSplit;
    private previewTrim;
    private previewReject;
    preview(id: string): Promise<{
        original: {
            start: string;
            end: string;
            days: string;
        };
        visualization: VisualizationRange[];
        segments: never[];
        deltas: null;
        payroll: never[];
        warnings: never[];
    }>;
    apply(id: string, dto: OverlapApplyDto): Promise<{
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
            visualization: VisualizationRange[];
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
            visualization: VisualizationRange[];
        };
    }>;
    private calculateDays;
    private calculateTrim;
    private computeSplitDeltas;
    private computeTrimDeltas;
    private computePayrollPeriods;
}
