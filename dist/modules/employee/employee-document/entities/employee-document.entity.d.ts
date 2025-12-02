export declare enum DocumentType {
    ID = "id",
    CONTRACT = "contract",
    CERTIFICATE = "certificate",
    POLICY = "policy",
    OTHER = "other"
}
export declare class EmployeeDocument {
    id: string;
    assignUuid(): void;
    employeeId: string;
    title: string;
    type: DocumentType;
    fileName: string;
    filePath: string;
    mimeType: string;
    size: number;
    issueDate?: string | null;
    expiryDate?: string | null;
    isVerified: boolean;
    isActive: boolean;
    notes?: string | null;
    createdAt: Date;
    updatedAt: Date;
}
