import { Employee } from 'src/modules/employee/employee/entities/employee.entity';
export declare enum SeparationStatus {
    DRAFT = "draft",
    SUBMITTED = "submitted",
    APPROVED = "approved",
    REJECTED = "rejected",
    WITHDRAWN = "withdrawn",
    FINALIZED = "finalized"
}
export declare enum Types {
    VOLUNTARY = "voluntary",
    INVOLUNTARY = "involuntary",
    DRAFT = "draft"
}
export declare enum AssetClearanceStatus {
    PENDING = "pending",
    CLEARED = "cleared",
    HOLD = "hold",
    NOT_APPLICABLE = "not_applicable"
}
export declare class Separation {
    id: string;
    assignUuid(): void;
    employeeId: string;
    managerId?: string | null;
    intendedDate: string;
    intendedLastWorkingDate: string;
    approvedLastWorkingDate?: string | null;
    status: SeparationStatus;
    reasonId?: string | null;
    reasonNote?: string | null;
    noticePeriodDays?: number | null;
    noticePeriodStartDate?: string | null;
    noticePeriodEndDate?: string | null;
    assetStatus: AssetClearanceStatus;
    changedBy?: string | null;
    changedAt?: Date | null;
    remarks?: string | null;
    finalizedBy?: string | null;
    finalizedAt?: Date | null;
    isActive: boolean;
    tenantId?: string | null;
    hrId?: string | null;
    createdAt: Date;
    updatedAt: Date;
    ManagerApproval: boolean;
    hrApproval: boolean;
    type: Types;
    category?: string | null;
    supportingDetails?: string | null;
    employee: Employee;
}
