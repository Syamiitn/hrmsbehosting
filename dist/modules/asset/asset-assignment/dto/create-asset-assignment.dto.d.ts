import { AssignmentStatus } from '../entities/asset-assignment.entity';
export declare class CreateAssetAssignmentDto {
    assetId: string;
    employeeId: string;
    assignedAt?: string;
    dueDate?: string;
    status?: AssignmentStatus;
    conditionOnAssign?: string;
    conditionOnReturn?: string;
    notes?: string;
}
