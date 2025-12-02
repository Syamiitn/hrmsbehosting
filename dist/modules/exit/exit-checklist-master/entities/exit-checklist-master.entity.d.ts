export declare class ExitChecklistMaster {
    id: string;
    assignUuid(): void;
    name: string;
    code?: string | null;
    category?: string | null;
    description?: string | null;
    isMandatory: boolean;
    requiresAssetClearance: boolean;
    requiresFinanceClearance: boolean;
    requiresItClearance: boolean;
    requiresHrInterview: boolean;
    defaultAssigneeId?: string | null;
    estimatedDays?: number | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
