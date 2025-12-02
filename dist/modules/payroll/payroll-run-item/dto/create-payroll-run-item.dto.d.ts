import { PayrollRunItemStatus } from '../entities/payroll-run-item.entity';
export declare class CreatePayrollRunItemDto {
    payrollRunId: string;
    employeeId: string;
    basicPay: number;
    allowances?: number;
    deductions?: number;
    grossPay?: number;
    netPay?: number;
    status?: PayrollRunItemStatus;
    notes?: string;
    isActive?: boolean;
}
