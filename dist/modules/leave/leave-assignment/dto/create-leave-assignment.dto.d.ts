export declare class CreateLeaveAssignmentDto {
    employeeId: string;
    leaveTypeId: string;
    periodStart: string;
    periodEnd: string;
    openingBalance?: number;
    allocated?: number;
    used?: number;
    carriedForward?: number;
    balance?: number;
    notes?: string;
    isActive?: boolean;
}
