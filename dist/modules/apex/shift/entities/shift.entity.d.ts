export interface ShiftCompany {
    organizationId: string;
    name: string;
}
export declare class Shift {
    id: string;
    assignUuid(): void;
    name: string;
    code?: string | null;
    description?: string | null;
    startTime: string;
    endTime: string;
    crossMidnight: boolean;
    breakMinutes: number;
    totalMinutes: number;
    graceLateMinutes: number;
    graceEarlyMinutes: number;
    timezone?: string | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    companies?: ShiftCompany[];
}
