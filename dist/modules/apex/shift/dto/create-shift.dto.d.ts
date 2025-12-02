declare class CompanyDto {
    organizationId?: string;
    name?: string;
}
export declare class CreateShiftDto {
    name: string;
    code?: string;
    description?: string;
    startTime: string;
    endTime: string;
    crossMidnight?: boolean;
    breakMinutes?: number;
    graceLateMinutes?: number;
    graceEarlyMinutes?: number;
    timezone?: string;
    isActive?: boolean;
    companies?: CompanyDto[];
}
export {};
