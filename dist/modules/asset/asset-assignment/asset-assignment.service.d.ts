import { Repository } from 'typeorm';
import { AssetAssignment } from './entities/asset-assignment.entity';
import { CreateAssetAssignmentDto } from './dto/create-asset-assignment.dto';
import { UpdateAssetAssignmentDto } from './dto/update-asset-assignment.dto';
import { QueryAssetAssignmentDto } from './dto/query-asset-assignment.dto';
export declare class AssetAssignmentService {
    private readonly repo;
    constructor(repo: Repository<AssetAssignment>);
    private isDuplicateError;
    private toDate;
    private ensureAssetNotActivelyAssigned;
    create(dto: CreateAssetAssignmentDto): Promise<AssetAssignment>;
    findAll(query?: QueryAssetAssignmentDto): Promise<AssetAssignment[]>;
    findOne(id: string): Promise<AssetAssignment>;
    update(id: string, dto: UpdateAssetAssignmentDto): Promise<AssetAssignment>;
    remove(id: string): Promise<void>;
}
