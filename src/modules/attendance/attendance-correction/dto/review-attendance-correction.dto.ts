import { IsEnum, IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';
import { AttendanceCorrectionStage } from '../entities/attendance-correction.entity';

export enum AttendanceCorrectionDecision {
  APPROVE = 'APPROVE',
  REJECT = 'REJECT',
}

export class ReviewAttendanceCorrectionDto {
  @IsUUID()
  reviewerId: string;

  @IsEnum(AttendanceCorrectionStage)
  reviewerRole: AttendanceCorrectionStage;

  @IsEnum(AttendanceCorrectionDecision)
  decision: AttendanceCorrectionDecision;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  comment?: string;
}
