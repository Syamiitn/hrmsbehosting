import { ExitTaskStatus } from '../entities/exit-task.entity';
export declare class QueryExitTaskDto {
    page?: number;
    limit?: number;
    employeeId?: string;
    assignedToId?: string;
    status?: ExitTaskStatus;
    isMandatory?: boolean;
    isActive?: boolean;
    search?: string;
    dueFrom?: string;
    dueTo?: string;
    completedFrom?: string;
    completedTo?: string;
    sortBy?: 'createdAt' | 'dueDate' | 'title';
    sortOrder?: 'ASC' | 'DESC';
}
