import { AssetAssignmentService } from './asset-assignment.service';
import { CreateAssetAssignmentDto } from './dto/create-asset-assignment.dto';
import { UpdateAssetAssignmentDto } from './dto/update-asset-assignment.dto';
import { QueryAssetAssignmentDto } from './dto/query-asset-assignment.dto';
export declare class AssetAssignmentController {
    private readonly service;
    constructor(service: AssetAssignmentService);
    create(dto: CreateAssetAssignmentDto): Promise<import("./entities/asset-assignment.entity").AssetAssignment>;
    findAll(query: QueryAssetAssignmentDto): Promise<import("./entities/asset-assignment.entity").AssetAssignment[]>;
    findOne(id: string): Promise<import("./entities/asset-assignment.entity").AssetAssignment>;
    update(id: string, dto: UpdateAssetAssignmentDto): Promise<import("./entities/asset-assignment.entity").AssetAssignment>;
    remove(id: string): Promise<void>;
}
