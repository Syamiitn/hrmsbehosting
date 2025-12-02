import { HolidayType } from '../entities/holiday.entity';
declare class CompanyDto {
    organizationId?: string;
    name?: string;
}
export declare class CreateHolidayDto {
    name: string;
    date: string;
    type?: HolidayType;
    isRecurring?: boolean;
    country?: string;
    state?: string;
    city?: string;
    description?: string;
    isActive?: boolean;
    companies?: CompanyDto[];
}
export {};
