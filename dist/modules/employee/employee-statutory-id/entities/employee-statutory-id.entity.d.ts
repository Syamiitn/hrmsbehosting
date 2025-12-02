export declare enum StatutoryIdType {
    PAN = "pan",
    AADHAAR = "aadhaar",
    SSN = "ssn",
    NIN = "nin",
    TAX = "tax",
    PASSPORT = "passport",
    DRIVER_LICENSE = "driver_license",
    OTHER = "other"
}
export declare class EmployeeStatutoryId {
    id: string;
    assignUuid(): void;
    employeeId: string;
    type: StatutoryIdType;
    idNumber: string;
    issuedBy?: string | null;
    issueDate?: string | null;
    expiryDate?: string | null;
    country?: string | null;
    isVerified: boolean;
    notes?: string | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
