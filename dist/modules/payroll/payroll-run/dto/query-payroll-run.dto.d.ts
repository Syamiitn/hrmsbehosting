import { PayrollRunStatus } from '../entities/payroll-run.entity';
export declare class QueryPayrollRunDto {
    page?: number;
    limit?: number;
    status?: PayrollRunStatus;
    code?: string;
    search?: string;
    periodStartFrom?: string;
    periodStartTo?: string;
    payDateFrom?: string;
    payDateTo?: string;
    sortBy?: 'createdAt' | 'periodStart' | 'payDate';
    sortOrder?: 'ASC' | 'DESC';
}
