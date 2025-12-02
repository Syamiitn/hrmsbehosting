export declare class AdjustLeaveBalanceDto {
    employeeId: string;
    leaveTypeId: string;
    adjustment: number;
    reason: string;
    reference?: string;
    createdByUserId: string;
    isCompOff?: boolean;
    earnedFrom?: string;
}
