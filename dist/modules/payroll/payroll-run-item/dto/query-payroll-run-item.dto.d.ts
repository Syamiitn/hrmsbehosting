import { PayrollRunItemStatus } from '../entities/payroll-run-item.entity';
export declare class QueryPayrollRunItemDto {
    page?: number;
    limit?: number;
    payrollRunId?: string;
    employeeId?: string;
    status?: PayrollRunItemStatus;
    search?: string;
    sortBy?: 'createdAt' | 'grossPay' | 'netPay';
    sortOrder?: 'ASC' | 'DESC';
}
