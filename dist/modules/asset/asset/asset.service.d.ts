import { Repository } from 'typeorm';
import { Asset } from './entities/asset.entity';
import { CreateAssetDto } from './dto/create-asset.dto';
import { UpdateAssetDto } from './dto/update-asset.dto';
import { QueryAssetDto } from './dto/query-asset.dto';
export declare class AssetService {
    private readonly assetRepository;
    constructor(assetRepository: Repository<Asset>);
    private ensureUnique;
    create(dto: CreateAssetDto): Promise<Asset>;
    findAll(query?: QueryAssetDto): Promise<Asset[]>;
    findOne(id: string): Promise<Asset>;
    update(id: string, dto: UpdateAssetDto): Promise<Asset>;
    remove(id: string): Promise<void>;
}
