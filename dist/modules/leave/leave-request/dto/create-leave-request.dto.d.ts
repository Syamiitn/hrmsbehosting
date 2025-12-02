import { LeaveRequestStatus } from '../entities/leave-request.entity';
export declare class CreateLeaveRequestDto {
    employeeId: string;
    leaveTypeId: string;
    startDate: string;
    endDate: string;
    reason: string;
    isHalfDay?: boolean;
    totalDays?: number;
    status?: LeaveRequestStatus;
    approvedBy?: string;
    approvedAt?: string;
    isActive?: boolean;
    managerId?: string;
    hrId?: string;
    isManagerApproval?: boolean;
    ishrApproval?: boolean;
}
