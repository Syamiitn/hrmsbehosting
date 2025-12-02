export declare class CreateLeaveAllocationDto {
    employeeId: string;
    leaveTypeId: string;
    year: number;
    allocatedDays: number;
    referenceCode?: string;
    reason?: string;
    allocatedBy?: number;
    isActive?: boolean;
}
