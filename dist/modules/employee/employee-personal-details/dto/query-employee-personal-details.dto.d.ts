import { BloodGroup, MaritalStatus } from '../entities/employee-personal-details.entity';
export declare class QueryEmployeePersonalDetailsDto {
    page?: number;
    limit?: number;
    employeeId?: string;
    maritalStatus?: MaritalStatus;
    bloodGroup?: BloodGroup;
    sortBy?: 'createdAt';
    sortOrder?: 'ASC' | 'DESC';
}
