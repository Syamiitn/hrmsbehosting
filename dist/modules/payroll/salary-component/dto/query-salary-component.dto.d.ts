import { CalculationMethod, SalaryComponentType } from '../entities/salary-component.entity';
export declare class QuerySalaryComponentDto {
    page?: number;
    limit?: number;
    search?: string;
    type?: SalaryComponentType;
    calculationMethod?: CalculationMethod;
    taxable?: boolean;
    preTax?: boolean;
    minAmount?: number;
    maxAmount?: number;
    minPercentage?: number;
    maxPercentage?: number;
    minSequence?: number;
    maxSequence?: number;
    isActive?: boolean;
    sortBy?: 'createdAt' | 'name' | 'sequence';
    sortOrder?: 'ASC' | 'DESC';
}
