import { AssetService } from './asset.service';
import { CreateAssetDto } from './dto/create-asset.dto';
import { UpdateAssetDto } from './dto/update-asset.dto';
import { QueryAssetDto } from './dto/query-asset.dto';
export declare class AssetController {
    private readonly assetService;
    constructor(assetService: AssetService);
    create(dto: CreateAssetDto): Promise<import("./entities/asset.entity").Asset>;
    findAll(query: QueryAssetDto): Promise<import("./entities/asset.entity").Asset[]>;
    findOne(id: string): Promise<import("./entities/asset.entity").Asset>;
    update(id: string, dto: UpdateAssetDto): Promise<import("./entities/asset.entity").Asset>;
    remove(id: string): Promise<void>;
}
