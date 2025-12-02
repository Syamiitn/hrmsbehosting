export declare class ConvertLeaveBalanceDto {
    employeeId: string;
    fromLeaveTypeId: string;
    toLeaveTypeId: string;
    duration: number;
    reason?: string;
    sandwichLeavePolicy?: boolean;
    leaveRequestId?: string;
}
