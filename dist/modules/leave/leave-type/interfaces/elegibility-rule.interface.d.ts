export interface EligibilityRule {
    gender?: string;
    time?: string;
    department?: string;
    documentationRequired?: boolean;
    canBeClubbed?: boolean;
    noticeDays?: number;
    maxContinuousDays?: number;
    minGapBetweenLeaves?: number;
}
