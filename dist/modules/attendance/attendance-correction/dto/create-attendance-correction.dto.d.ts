import { AttendanceCorrectionType, AttendanceCorrectionStatus } from '../entities/attendance-correction.entity';
export declare class CreateAttendanceCorrectionDto {
    employeeId: string;
    submittedByUserId: string;
    date: string;
    correctionType: AttendanceCorrectionType;
    status: AttendanceCorrectionStatus;
    requestedCheckInTime?: string;
    requestedCheckOutTime?: string;
    reason: string;
    managerApproverId?: string;
    hrApproverId?: string;
    correctionBy?: string;
    isManagerApproval?: boolean;
    submit?: boolean;
    hrReviewedAt?: string | null;
    managerReviewedAt?: string | null;
}
