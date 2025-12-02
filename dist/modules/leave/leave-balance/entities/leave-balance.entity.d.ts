import { LeaveType } from '../../leave-type/entities/leave-type.entity';
import { Employee } from '../../../employee/employee/entities/employee.entity';
export declare class LeaveBalance {
    id: string;
    assignUuid(): void;
    employee: Employee;
    leaveType: LeaveType;
    totalDays: number;
    usedDays: number;
    carryForward: number;
    sandwichLeavePolicy: boolean;
    reason: string;
    reference: string;
    lastUpdatedByUserId: string;
    isCompOff: boolean;
    compOffEarnedFrom: Date | null;
    updatedAt: Date;
}
