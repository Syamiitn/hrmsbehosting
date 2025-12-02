import { ExitProcessStatus } from '../entities/exit-process.entity';
export declare class QueryExitProcessDto {
    page?: number;
    limit?: number;
    employeeId?: string;
    status?: ExitProcessStatus;
    assetsCleared?: boolean;
    financeCleared?: boolean;
    itCleared?: boolean;
    hrCleared?: boolean;
    managerCleared?: boolean;
    isActive?: boolean;
    search?: string;
    startFrom?: string;
    startTo?: string;
    plannedFrom?: string;
    plannedTo?: string;
    actualFrom?: string;
    actualTo?: string;
    sortBy?: 'createdAt' | 'startDate' | 'plannedExitDate';
    sortOrder?: 'ASC' | 'DESC';
}
