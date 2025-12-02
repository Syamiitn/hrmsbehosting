import { StatutoryIdType } from '../entities/employee-statutory-id.entity';
export declare class CreateEmployeeStatutoryIdDto {
    employeeId: string;
    type?: StatutoryIdType;
    idNumber: string;
    issuedBy?: string;
    issueDate?: string;
    expiryDate?: string;
    country?: string;
    isVerified?: boolean;
    isActive?: boolean;
    notes?: string;
}
