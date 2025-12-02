export declare enum SalaryComponentType {
    EARNING = "earning",
    DEDUCTION = "deduction"
}
export declare enum CalculationMethod {
    FIXED = "fixed",
    PERCENTAGE = "percentage",
    FORMULA = "formula"
}
export declare class SalaryComponent {
    id: string;
    assignUuid(): void;
    name: string;
    code?: string | null;
    description?: string | null;
    type: SalaryComponentType;
    calculationMethod: CalculationMethod;
    amount: string;
    percentage: string;
    formula?: string | null;
    taxable: boolean;
    preTax: boolean;
    dependsOnCodes?: string | null;
    sequence: number;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
