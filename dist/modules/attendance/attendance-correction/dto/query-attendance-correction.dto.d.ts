import { AttendanceCorrectionStage, AttendanceCorrectionStatus } from '../entities/attendance-correction.entity';
export declare class QueryAttendanceCorrectionDto {
    employeeId?: string;
    status?: AttendanceCorrectionStatus;
    stage?: AttendanceCorrectionStage;
    assigneeId?: string;
    hrId?: string;
    managerId?: string;
    dateFrom?: string;
    dateTo?: string;
    search?: string;
    departmentId?: string;
    isManagerApproval?: boolean;
    page?: number;
    limit?: number;
}
