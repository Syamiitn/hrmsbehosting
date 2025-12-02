export declare class CreateExitChecklistMasterDto {
    name: string;
    code?: string;
    category?: string;
    description?: string;
    isMandatory?: boolean;
    requiresAssetClearance?: boolean;
    requiresFinanceClearance?: boolean;
    requiresItClearance?: boolean;
    requiresHrInterview?: boolean;
    defaultAssigneeId?: string;
    estimatedDays?: number;
    isActive?: boolean;
}
