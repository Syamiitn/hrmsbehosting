export declare enum PayrollRunStatus {
    DRAFT = "draft",
    PROCESSING = "processing",
    PROCESSED = "processed",
    PAID = "paid",
    CANCELED = "canceled"
}
export declare class PayrollRun {
    id: string;
    assignUuid(): void;
    code?: string | null;
    periodStart: string;
    periodEnd: string;
    payDate?: string | null;
    status: PayrollRunStatus;
    totalEmployees: number;
    totalGross: string;
    totalDeductions: string;
    totalNet: string;
    isLocked: boolean;
    isActive: boolean;
    notes?: string | null;
    createdAt: Date;
    updatedAt: Date;
}
