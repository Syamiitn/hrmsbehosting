import { BreakupType } from '../entities/payroll-run-item-breakup.entity';
export declare class CreatePayrollRunItemBreakupDto {
    payrollRunItemId: string;
    type: BreakupType;
    componentName: string;
    amount: number;
    isTaxable?: boolean;
    isActive?: boolean;
    notes?: string;
}
