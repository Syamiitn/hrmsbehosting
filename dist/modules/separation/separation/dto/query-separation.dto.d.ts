import { SeparationStatus, AssetClearanceStatus, Types } from '../entities/separation.entity';
export declare class QuerySeparationDto {
    page?: number;
    limit?: number;
    employeeId?: string;
    managerId?: string;
    status?: SeparationStatus;
    assetStatus?: AssetClearanceStatus;
    type?: Types;
    intendedFrom?: string;
    intendedTo?: string;
    lastWorkingFrom?: string;
    lastWorkingTo?: string;
    search?: string;
    sortBy?: 'createdAt' | 'intendedDate' | 'intendedLastWorkingDate' | 'approvedLastWorkingDate' | 'noticePeriodEndDate' | 'changedAt' | 'finalizedAt';
    sortOrder?: 'ASC' | 'DESC';
    reasonId?: string;
    managerApproval?: boolean;
    hrId?: string;
}
