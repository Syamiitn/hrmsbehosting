import { AssignmentStatus } from '../entities/asset-assignment.entity';
export declare class QueryAssetAssignmentDto {
    page?: number;
    limit?: number;
    assetId?: string;
    employeeId?: string;
    status?: AssignmentStatus;
    search?: string;
}
