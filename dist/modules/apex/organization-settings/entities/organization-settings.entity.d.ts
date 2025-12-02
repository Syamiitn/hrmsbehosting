import { Organization } from '../../organization/entities/organization.entity';
import { User } from '../../user/entities/user.entity';
export declare enum ReportingCycle {
    MONTHLY = "monthly",
    QUARTERLY = "quarterly",
    YEARLY = "yearly"
}
export declare class OrganizationSettings {
    id: string;
    assignUuid(): void;
    organizationId: string;
    organization?: Organization;
    workingDaysCsv: string;
    weekStartDay: string;
    fiscalYearStartDate?: string | null;
    fiscalYearEndDate?: string | null;
    defaultLeavePolicyId?: string | null;
    defaultShiftId?: string | null;
    isTwoFactorRequired: boolean;
    isAuditTrailEnabled: boolean;
    isGdprCompliant: boolean;
    dataRetentionDays?: number | null;
    reportingCycle: ReportingCycle;
    lastSyncTimestamp?: Date | null;
    updatedByUserId?: string | null;
    updatedByUser?: User | null;
    updatedAt: Date;
}
