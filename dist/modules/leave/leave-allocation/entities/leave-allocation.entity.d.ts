export declare class LeaveAllocation {
    id: string;
    assignUuid(): void;
    employeeId: string;
    leaveTypeId: string;
    year: number;
    allocatedDays: string;
    referenceCode?: string | null;
    reason?: string | null;
    allocatedBy?: number | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
