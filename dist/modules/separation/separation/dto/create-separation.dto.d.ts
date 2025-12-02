import { AssetClearanceStatus, SeparationStatus, Types } from '../entities/separation.entity';
export declare class CreateSeparationDto {
    employeeId: string;
    managerId?: string;
    intendedDate: string;
    intendedLastWorkingDate: string;
    approvedLastWorkingDate?: string;
    status?: SeparationStatus;
    tenantId?: string;
    reasonId?: string;
    reasonNote?: string;
    noticePeriodDays?: number;
    noticePeriodStartDate?: string;
    noticePeriodEndDate?: string;
    assetStatus?: AssetClearanceStatus;
    changedBy?: string;
    changedAt?: string;
    remarks?: string;
    finalizedBy?: string;
    finalizedAt?: string;
    isActive?: boolean;
    hrId?: string;
    type?: Types;
    ManagerApproval?: boolean;
    hrApproval?: boolean;
    category?: string;
    supportingDetails?: string;
}
