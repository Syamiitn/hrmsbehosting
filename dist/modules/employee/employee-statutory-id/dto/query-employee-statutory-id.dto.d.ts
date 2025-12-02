import { StatutoryIdType } from '../entities/employee-statutory-id.entity';
export declare class QueryEmployeeStatutoryIdDto {
    page?: number;
    limit?: number;
    employeeId?: string;
    type?: StatutoryIdType;
    country?: string;
    isVerified?: boolean;
    isActive?: boolean;
    search?: string;
    issueFrom?: string;
    issueTo?: string;
    expiryFrom?: string;
    expiryTo?: string;
    sortBy?: 'createdAt' | 'expiryDate' | 'idNumber';
    sortOrder?: 'ASC' | 'DESC';
}
