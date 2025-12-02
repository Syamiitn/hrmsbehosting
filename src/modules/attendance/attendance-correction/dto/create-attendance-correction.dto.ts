import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsDateString,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  Matches,
  MaxLength,
} from 'class-validator';
import {
  AttendanceCorrectionType,
  AttendanceCorrectionStatus,
} from '../entities/attendance-correction.entity';

const TIME_REGEX = /^([0-1]\d|2[0-3]):([0-5]\d)(:[0-5]\d)?$/;

export class CreateAttendanceCorrectionDto {
  @IsUUID()
  employeeId: string;

  @IsUUID()
  @IsOptional()
  submittedByUserId: string;

  @IsDateString()
  date: string;

  @IsEnum(AttendanceCorrectionType)
  correctionType: AttendanceCorrectionType;

  @IsOptional()
  @IsEnum(AttendanceCorrectionStatus)
  status: AttendanceCorrectionStatus;

  @IsOptional()
  @Matches(TIME_REGEX)
  requestedCheckInTime?: string;

  @IsOptional()
  @Matches(TIME_REGEX)
  requestedCheckOutTime?: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(2000)
  reason: string;

  @IsOptional()
  @IsUUID()
  managerApproverId?: string;

  @IsOptional()
  @IsUUID()
  hrApproverId?: string;

  @IsOptional()
  @IsUUID()
  correctionBy?: string;

  @IsBoolean()
  @IsOptional()
  isManagerApproval?: boolean;

  @Type(() => Boolean)
  @IsBoolean()
  @IsOptional()
  submit?: boolean;

  @IsOptional()
  @IsDateString()
  hrReviewedAt?: string | null;

  @IsOptional()
  @IsDateString()
  managerReviewedAt?: string | null;
}
