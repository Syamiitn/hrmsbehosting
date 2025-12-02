import { DocumentVersion } from './document-version.entity';
import { Employee } from 'src/modules/employee/employee/entities/employee.entity';
export declare enum DocumentStatus {
    PENDING = "pending",
    APPROVED = "approved",
    REJECTED = "rejected"
}
export declare enum StorageProvider {
    LOCAL = "local",
    S3 = "s3"
}
export declare class Document {
    id: string;
    assignUuid(): void;
    title: string;
    docCategory: string;
    mimeType: string;
    size: string;
    ownerUserId?: string | null;
    storageProvider: StorageProvider;
    currentVersion: number;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    versions?: DocumentVersion[];
    employee: Employee;
    employeeId: string;
    status: DocumentStatus;
}
