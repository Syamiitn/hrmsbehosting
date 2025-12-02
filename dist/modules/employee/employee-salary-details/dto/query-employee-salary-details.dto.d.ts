import { PayFrequency } from '../entities/employee-salary-details.entity';
export declare class QueryEmployeeSalaryDetailsDto {
    page?: number;
    limit?: number;
    employeeId?: string;
    payFrequency?: PayFrequency;
    currency?: string;
    sortBy?: 'createdAt';
    sortOrder?: 'ASC' | 'DESC';
}
