import { BreakupType } from '../entities/payroll-run-item-breakup.entity';
export declare class QueryPayrollRunItemBreakupDto {
    page?: number;
    limit?: number;
    payrollRunItemId?: string;
    type?: BreakupType;
    search?: string;
    minAmount?: number;
    maxAmount?: number;
    sortBy?: 'createdAt' | 'amount' | 'componentName';
    sortOrder?: 'ASC' | 'DESC';
}
