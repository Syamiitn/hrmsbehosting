export declare enum AssignmentStatus {
    ACTIVE = "active",
    RETURNED = "returned",
    OVERDUE = "overdue",
    LOST = "lost",
    DAMAGED = "damaged"
}
export declare class AssetAssignment {
    id: string;
    assignUuid(): void;
    assetId: string;
    employeeId: string;
    assignedAt: Date;
    dueDate?: string | null;
    returnedAt?: Date | null;
    status: AssignmentStatus;
    conditionOnAssign?: string | null;
    conditionOnReturn?: string | null;
    notes?: string | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
