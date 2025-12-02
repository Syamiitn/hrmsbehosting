import { SeparationTaskPriority, SeparationTaskStatus } from '../entities/separation-task.entity';
export declare class QuerySeparationTaskDto {
    page?: number;
    limit?: number;
    separationId?: string;
    assignedTo?: number;
    status?: SeparationTaskStatus;
    priority?: SeparationTaskPriority;
    dueFrom?: string;
    dueTo?: string;
    search?: string;
    sortBy?: 'createdAt' | 'dueDate' | 'updatedAt';
    sortOrder?: 'ASC' | 'DESC';
}
