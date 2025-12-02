export declare enum AssetStatus {
    AVAILABLE = "available",
    ASSIGNED = "assigned",
    MAINTENANCE = "maintenance",
    RETIRED = "retired"
}
export declare class Asset {
    id: string;
    assignUuid(): void;
    name: string;
    assetTag: string;
    category: string;
    status: AssetStatus;
    serialNumber?: string | null;
    purchaseDate?: string | null;
    purchaseCost?: string | null;
    location?: string | null;
    vendor?: string | null;
    notes?: string | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
