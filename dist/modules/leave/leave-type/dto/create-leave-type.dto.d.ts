import type { EligibilityRule } from '../interfaces/elegibility-rule.interface';
declare class CompanyDto {
    organizationId?: string;
    name?: string;
}
export declare class CreateLeaveTypeDto {
    name: string;
    code: string;
    description?: string;
    leaveType: string;
    accrualType: string;
    accrualRate?: string;
    maxDaysPerYear: number;
    totalLeaves: string;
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
    companies?: CompanyDto[];
}
export {};
