export declare enum PayrollRunItemStatus {
    DRAFT = "draft",
    PROCESSED = "processed",
    PAID = "paid",
    CANCELED = "canceled"
}
export declare class PayrollRunItem {
    id: string;
    assignUuid(): void;
    payrollRunId: string;
    employeeId: string;
    basicPay: string;
    allowances: string;
    deductions: string;
    grossPay: string;
    netPay: string;
    status: PayrollRunItemStatus;
    notes?: string | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
