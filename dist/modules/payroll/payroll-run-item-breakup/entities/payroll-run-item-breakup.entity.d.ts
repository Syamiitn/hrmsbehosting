export declare enum BreakupType {
    EARNING = "earning",
    DEDUCTION = "deduction"
}
export declare class PayrollRunItemBreakup {
    id: string;
    assignUuid(): void;
    payrollRunItemId: string;
    type: BreakupType;
    componentName: string;
    amount: string;
    isTaxable: boolean;
    notes?: string | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
