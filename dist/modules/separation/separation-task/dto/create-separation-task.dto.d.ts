import { SeparationTaskPriority, SeparationTaskStatus } from '../entities/separation-task.entity';
export declare class CreateSeparationTaskDto {
    separationId: string;
    title: string;
    description?: string;
    priority?: SeparationTaskPriority;
    status?: SeparationTaskStatus;
    assignedTo?: number;
    dueDate?: string;
    remarks?: string;
    isActive?: boolean;
}
