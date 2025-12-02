export declare enum ExitTaskStatus {
    PENDING = "pending",
    IN_PROGRESS = "in_progress",
    COMPLETED = "completed",
    CANCELED = "canceled"
}
export declare class ExitTask {
    id: string;
    assignUuid(): void;
    employeeId: string;
    title: string;
    description?: string | null;
    status: ExitTaskStatus;
    dueDate?: string | null;
    completedAt?: Date | null;
    assignedToId?: string | null;
    isMandatory: boolean;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
