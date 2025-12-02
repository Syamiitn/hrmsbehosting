export declare enum ExitProcessStatus {
    INITIATED = "initiated",
    IN_PROGRESS = "in_progress",
    CLEARED = "cleared",
    COMPLETED = "completed",
    CANCELED = "canceled"
}
export declare class ExitProcess {
    id: string;
    assignUuid(): void;
    employeeId: string;
    status: ExitProcessStatus;
    startDate: string;
    plannedExitDate?: string | null;
    actualExitDate?: string | null;
    exitInterviewDate?: string | null;
    reason?: string | null;
    assetsCleared: boolean;
    financeCleared: boolean;
    itCleared: boolean;
    hrCleared: boolean;
    managerCleared: boolean;
    clearanceNotes?: string | null;
    completedAt?: Date | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
