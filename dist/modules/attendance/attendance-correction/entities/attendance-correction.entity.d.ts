import { Employee } from 'src/modules/employee/employee/entities/employee.entity';
export declare enum AttendanceCorrectionType {
    MISSING_IN = "MISSING_IN",
    MISSING_OUT = "MISSING_OUT",
    WRONG_TIME = "WRONG_TIME"
}
export declare enum AttendanceCorrectionStatus {
    DRAFT = "DRAFT",
    PENDING = "PENDING",
    PENDING_MANAGER = "PENDING_MANAGER",
    PENDING_HR = "PENDING_HR",
    APPROVED = "APPROVED",
    REJECTED = "REJECTED",
    CANCELLED = "CANCELLED"
}
export declare enum AttendanceCorrectionStage {
    EMPLOYEE = "EMPLOYEE",
    MANAGER = "MANAGER",
    HR = "HR",
    NONE = "NONE"
}
export declare class AttendanceCorrection {
    id: string;
    assignUuid(): void;
    employeeId: string;
    submittedByUserId: string;
    date: string;
    correctionType: AttendanceCorrectionType;
    requestedCheckInTime?: string | null;
    requestedCheckOutTime?: string | null;
    reason: string;
    status: AttendanceCorrectionStatus;
    currentStage: AttendanceCorrectionStage;
    managerApproverId?: string | null;
    hrApproverId?: string | null;
    currentAssigneeId?: string | null;
    managerReviewerId?: string | null;
    managerReviewedAt?: Date | null;
    hrReviewerId?: string | null;
    hrReviewedAt?: Date | null;
    decisionComment?: string | null;
    rejectionReason?: string | null;
    approvedAt?: Date | null;
    submittedAt?: Date | null;
    cancelledAt?: Date | null;
    cancelledByUserId?: string | null;
    createdAt: Date;
    isManagerApproval: boolean;
    updatedAt: Date;
    employee: Employee;
}
