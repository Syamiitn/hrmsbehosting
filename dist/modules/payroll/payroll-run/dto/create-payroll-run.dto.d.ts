import { PayrollRunStatus } from '../entities/payroll-run.entity';
export declare class CreatePayrollRunDto {
    code?: string;
    periodStart: string;
    periodEnd: string;
    payDate?: string;
    status?: PayrollRunStatus;
    totalEmployees?: number;
    totalGross?: number;
    totalDeductions?: number;
    totalNet?: number;
    isLocked?: boolean;
    isActive?: boolean;
    notes?: string;
}
