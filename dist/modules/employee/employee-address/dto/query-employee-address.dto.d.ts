import { AddressType } from '../entities/employee-address.entity';
export declare class QueryEmployeeAddressDto {
    page?: number;
    limit?: number;
    employeeId?: string;
    type?: AddressType;
    city?: string;
    state?: string;
    country?: string;
    isPrimary?: boolean;
    isActive?: boolean;
    search?: string;
    fromFrom?: string;
    fromTo?: string;
    toFrom?: string;
    toTo?: string;
    sortBy?: 'createdAt' | 'city' | 'fromDate';
    sortOrder?: 'ASC' | 'DESC';
}
