import { DocumentType } from '../entities/employee-document.entity';
export declare class QueryEmployeeDocumentDto {
    page?: number;
    limit?: number;
    employeeId?: string;
    type?: DocumentType;
    isVerified?: boolean;
    isActive?: boolean;
    search?: string;
    sortBy?: 'createdAt' | 'issueDate' | 'expiryDate';
    sortOrder?: 'ASC' | 'DESC';
}
