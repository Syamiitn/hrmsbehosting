import { HolidayType } from '../entities/holiday.entity';
export declare class QueryHolidayDto {
    page?: number;
    limit?: number;
    search?: string;
    type?: HolidayType;
    country?: string;
    state?: string;
    city?: string;
    isRecurring?: boolean;
    isActive?: boolean;
    dateFrom?: string;
    dateTo?: string;
    sortBy?: 'createdAt' | 'date' | 'name';
    sortOrder?: 'ASC' | 'DESC';
}
