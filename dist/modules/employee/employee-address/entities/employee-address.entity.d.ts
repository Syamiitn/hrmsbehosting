export declare enum AddressType {
    HOME = "home",
    CURRENT = "current",
    PERMANENT = "permanent",
    WORK = "work",
    OTHER = "other"
}
export declare class EmployeeAddress {
    id: string;
    assignUuid(): void;
    employeeId: string;
    type: AddressType;
    line1: string;
    line2?: string | null;
    city: string;
    state?: string | null;
    postalCode?: string | null;
    country?: string | null;
    latitude?: string | null;
    longitude?: string | null;
    fromDate?: string | null;
    toDate?: string | null;
    isPrimary: boolean;
    isActive: boolean;
    notes?: string | null;
    createdAt: Date;
    updatedAt: Date;
}
