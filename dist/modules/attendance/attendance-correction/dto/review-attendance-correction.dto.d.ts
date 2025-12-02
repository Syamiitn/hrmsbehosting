import { AttendanceCorrectionStage } from '../entities/attendance-correction.entity';
export declare enum AttendanceCorrectionDecision {
    APPROVE = "APPROVE",
    REJECT = "REJECT"
}
export declare class ReviewAttendanceCorrectionDto {
    reviewerId: string;
    reviewerRole: AttendanceCorrectionStage;
    decision: AttendanceCorrectionDecision;
    comment?: string;
}
