export declare class CreateCalendarDto {
    name: string;
    code?: string;
    description?: string;
    timezone: string;
    country?: string;
    region?: string;
    effectiveFrom: string;
    effectiveTo?: string;
    isDefault?: boolean;
    isActive?: boolean;
}
