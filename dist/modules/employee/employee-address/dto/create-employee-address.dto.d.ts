import { AddressType } from '../entities/employee-address.entity';
export declare class CreateEmployeeAddressDto {
    employeeId: string;
    type?: AddressType;
    line1: string;
    line2?: string;
    city: string;
    state?: string;
    postalCode?: string;
    country?: string;
    latitude?: number;
    longitude?: number;
    fromDate?: string;
    toDate?: string;
    isPrimary?: boolean;
    isActive?: boolean;
    notes?: string;
}
