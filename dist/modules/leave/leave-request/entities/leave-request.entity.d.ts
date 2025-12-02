import { Employee } from 'src/modules/employee/employee/entities/employee.entity';
export declare enum LeaveRequestStatus {
    PENDING = "pending",
    APPROVED = "approved",
    REJECTED = "rejected",
    CANCELED = "cancelled"
}
export declare class LeaveRequest {
    id: string;
    assignUuid(): void;
    employeeId: string;
    leaveTypeId: string;
    startDate: string;
    endDate: string;
    totalDays: string;
    status: LeaveRequestStatus;
    reason: string;
    isHalfDay: boolean;
    approvedBy?: string | null;
    approvedAt?: Date | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    managerId?: string;
    hrId?: string;
    isManagerApproval: boolean;
    ishrApproval: boolean;
    employee: Employee;
}
