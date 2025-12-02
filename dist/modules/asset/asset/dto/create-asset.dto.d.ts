import { AssetStatus } from '../entities/asset.entity';
export declare class CreateAssetDto {
    name: string;
    assetTag: string;
    category: string;
    status?: AssetStatus;
    serialNumber?: string;
    purchaseDate?: string;
    purchaseCost?: number;
    location?: string;
    vendor?: string;
    notes?: string;
    isActive?: boolean;
}
