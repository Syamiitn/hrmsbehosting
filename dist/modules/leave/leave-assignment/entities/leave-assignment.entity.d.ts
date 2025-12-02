export declare class LeaveAssignment {
    id: string;
    assignUuid(): void;
    employeeId: string;
    leaveTypeId: string;
    periodStart: string;
    periodEnd: string;
    openingBalance: string;
    allocated: string;
    used: string;
    carriedForward: string;
    balance: string;
    notes?: string | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
