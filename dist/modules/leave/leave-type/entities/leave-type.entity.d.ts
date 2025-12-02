import type { EligibilityRule } from '../interfaces/elegibility-rule.interface';
export interface LeaveTypeCompany {
    organizationId: string;
    name: string;
}
export declare class LeaveType {
    id: string;
    assignUuid(): void;
    name: string;
    code?: string | null;
    description?: string | null;
    leaveType?: string | null;
    accrualType?: string | null;
    accrualRate?: string | null;
    maxDaysPerYear: number;
    totalLeaves: number;
    allowHalfDay: boolean;
    proRataOnJoining: boolean;
    autoRestOnYearEnd: boolean;
    enableLeaveBalanceTracking: boolean;
    carryForward: boolean;
    maxCarryForward: number;
    requiresApproval: boolean;
    isPaid: boolean;
    isActive: boolean;
    isGloballyEligible: boolean;
    eligibilityRule?: EligibilityRule;
    createdAt: Date;
    updatedAt: Date;
    companies?: LeaveTypeCompany[];
}
