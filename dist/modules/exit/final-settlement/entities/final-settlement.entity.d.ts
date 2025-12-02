export declare enum FinalSettlementStatus {
    DRAFT = "draft",
    PROCESSING = "processing",
    APPROVED = "approved",
    PAID = "paid",
    CANCELED = "canceled"
}
export declare class FinalSettlement {
    id: string;
    assignUuid(): void;
    employeeId: string;
    lastWorkingDate: string;
    noticePeriodDays?: number | null;
    settlementDate?: string | null;
    status: FinalSettlementStatus;
    salaryDue: string;
    leaveEncashment: string;
    gratuity: string;
    bonus: string;
    otherEarnings: string;
    totalEarnings: string;
    statutoryDeductions: string;
    otherDeductions: string;
    totalDeductions: string;
    netPayable: string;
    referenceCode?: string | null;
    bankAccountId?: string | null;
    remarks?: string | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
