import { DocumentType } from '../entities/employee-document.entity';
export declare class CreateEmployeeDocumentDto {
    employeeId: string;
    title: string;
    type?: DocumentType;
    fileName: string;
    filePath: string;
    mimeType: string;
    size: number;
    issueDate?: string;
    expiryDate?: string;
    isVerified?: boolean;
    isActive?: boolean;
    notes?: string;
}
