import { Separation } from '../../separation/entities/separation.entity';
export declare enum SeparationTaskStatus {
    PENDING = "pending",
    IN_PROGRESS = "in_progress",
    BLOCKED = "blocked",
    COMPLETED = "completed",
    CANCELED = "canceled"
}
export declare enum SeparationTaskPriority {
    LOW = "low",
    MEDIUM = "medium",
    HIGH = "high",
    CRITICAL = "critical"
}
export declare class SeparationTask {
    id: string;
    assignUuid(): void;
    separationId: string;
    separation?: Separation;
    title: string;
    description?: string | null;
    priority: SeparationTaskPriority;
    status: SeparationTaskStatus;
    assignedTo?: number | null;
    dueDate?: string | null;
    completedAt?: Date | null;
    completedBy?: number | null;
    remarks?: string | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
