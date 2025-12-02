import { PayFrequency } from '../entities/employee-salary-details.entity';
export declare class CreateEmployeeSalaryDetailsDto {
    employeeId: string;
    payFrequency?: PayFrequency;
    currency?: string;
    basicPay: number;
    hra?: number;
    allowances?: number;
    deductions?: number;
    variablePayPercent?: number;
    effectiveFrom?: string;
    effectiveTo?: string;
    isActive?: boolean;
    hourlyRate?: number;
    standardHoursPerWeek?: number;
    overtimeRatePercent?: number;
    bonusAnnual?: number;
    otherEarnings?: number;
    otherDeductions?: number;
    taxWithholdingPercent?: number;
    paymentMethod?: 'bank_transfer' | 'cash' | 'cheque' | 'other';
    bankAccountId?: string;
    monthlyStipend?: number;
}
