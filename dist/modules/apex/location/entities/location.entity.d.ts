export declare class Location {
    id: string;
    assignUuid(): void;
    name: string;
    code?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    city?: string | null;
    state?: string | null;
    postalCode?: string | null;
    country?: string | null;
    latitude?: string | null;
    longitude?: string | null;
    timezone?: string | null;
    phone?: string | null;
    email?: string | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
