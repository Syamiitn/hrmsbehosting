import { ExitProcessStatus } from '../entities/exit-process.entity';
export declare class CreateExitProcessDto {
    employeeId: string;
    status?: ExitProcessStatus;
    startDate: string;
    plannedExitDate?: string;
    actualExitDate?: string;
    exitInterviewDate?: string;
    reason?: string;
    assetsCleared?: boolean;
    financeCleared?: boolean;
    itCleared?: boolean;
    hrCleared?: boolean;
    managerCleared?: boolean;
    clearanceNotes?: string;
    isActive?: boolean;
}
