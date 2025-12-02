import { FinalSettlementStatus } from '../entities/final-settlement.entity';
export declare class CreateFinalSettlementDto {
    employeeId: string;
    lastWorkingDate: string;
    noticePeriodDays?: number;
    settlementDate?: string;
    status?: FinalSettlementStatus;
    salaryDue?: number;
    leaveEncashment?: number;
    gratuity?: number;
    bonus?: number;
    otherEarnings?: number;
    statutoryDeductions?: number;
    otherDeductions?: number;
    totalEarnings?: number;
    totalDeductions?: number;
    netPayable?: number;
    referenceCode?: string;
    bankAccountId?: string;
    remarks?: string;
    isActive?: boolean;
}
