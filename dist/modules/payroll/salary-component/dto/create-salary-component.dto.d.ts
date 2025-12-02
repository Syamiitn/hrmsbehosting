import { CalculationMethod, SalaryComponentType } from '../entities/salary-component.entity';
export declare class CreateSalaryComponentDto {
    name: string;
    code?: string;
    description?: string;
    type?: SalaryComponentType;
    calculationMethod?: CalculationMethod;
    amount?: number;
    percentage?: number;
    formula?: string;
    taxable?: boolean;
    preTax?: boolean;
    dependsOnCodes?: string;
    sequence?: number;
    isActive?: boolean;
}
