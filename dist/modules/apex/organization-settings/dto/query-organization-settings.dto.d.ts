import { ReportingCycle } from '../entities/organization-settings.entity';
export declare class QueryOrganizationSettingsDto {
    page?: number;
    limit?: number;
    organizationId?: string;
    reportingCycle?: ReportingCycle;
    updatedFrom?: string;
    updatedTo?: string;
    sortBy?: 'updatedAt';
    sortOrder?: 'ASC' | 'DESC';
}
