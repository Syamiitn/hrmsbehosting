import { Employee } from '../../employee/entities/employee.entity';
export declare enum PayFrequency {
    MONTHLY = "monthly",
    BIWEEKLY = "biweekly",
    WEEKLY = "weekly",
    ANNUAL = "annual"
}
export declare class EmployeeSalaryDetails {
    id: string;
    assignUuid(): void;
    payFrequency: PayFrequency;
    currency: string;
    basicPay: string;
    hra: string;
    allowances: string;
    deductions: string;
    variablePayPercent: string;
    grossMonthly: string;
    netMonthly: string;
    annualCtc: string;
    hourlyRate: string;
    standardHoursPerWeek: string;
    overtimeRatePercent: string;
    bonusAnnual: string;
    otherEarnings: string;
    otherDeductions: string;
    taxWithholdingPercent: string;
    paymentMethod?: 'bank_transfer' | 'cash' | 'cheque' | 'other' | null;
    bankAccountId?: string | null;
    effectiveFrom?: string | null;
    effectiveTo?: string | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    employee: Employee;
    employeeId: string;
    monthlyStipend?: number;
}
