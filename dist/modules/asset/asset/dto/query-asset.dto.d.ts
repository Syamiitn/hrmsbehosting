import { AssetStatus } from '../entities/asset.entity';
export declare class QueryAssetDto {
    page?: number;
    limit?: number;
    search?: string;
    category?: string;
    status?: AssetStatus;
    isActive?: boolean;
    sortBy?: 'createdAt' | 'name' | 'purchaseDate';
    sortOrder?: 'ASC' | 'DESC';
}
