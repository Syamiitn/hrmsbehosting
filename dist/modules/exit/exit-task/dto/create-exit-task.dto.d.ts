import { ExitTaskStatus } from '../entities/exit-task.entity';
export declare class CreateExitTaskDto {
    employeeId: string;
    title: string;
    description?: string;
    status?: ExitTaskStatus;
    dueDate?: string;
    completedAt?: string;
    assignedToId?: string;
    isMandatory?: boolean;
    isActive?: boolean;
}
