import { ReportingCycle } from '../entities/organization-settings.entity';
export declare class CreateOrganizationSettingsDto {
    organizationId: string;
    workingDaysCsv?: string;
    weekStartDay?: string;
    fiscalYearStartDate?: string;
    fiscalYearEndDate?: string;
    defaultLeavePolicyId?: string;
    defaultShiftId?: string;
    isTwoFactorRequired?: boolean;
    isAuditTrailEnabled?: boolean;
    isGdprCompliant?: boolean;
    dataRetentionDays?: number;
    reportingCycle?: ReportingCycle;
    lastSyncTimestamp?: string;
    updatedByUserId?: string;
}
