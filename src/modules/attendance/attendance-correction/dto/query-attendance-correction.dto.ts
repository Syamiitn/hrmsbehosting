import { Type, Transform } from 'class-transformer';
import {
  IsDateString,
  IsEnum,
  IsInt,
  IsOptional,
  IsUUID,
  Min,
  IsBoolean,
  IsString,
  MaxLength
} from 'class-validator';
import {
  AttendanceCorrectionStage,
  AttendanceCorrectionStatus,
} from '../entities/attendance-correction.entity';

export class QueryAttendanceCorrectionDto {
  @IsUUID()
  @IsOptional()
  employeeId?: string;

  @IsEnum(AttendanceCorrectionStatus)
  @IsOptional()
  status?: AttendanceCorrectionStatus;

  @IsEnum(AttendanceCorrectionStage)
  @IsOptional()
  stage?: AttendanceCorrectionStage;

  @IsUUID()
  @IsOptional()
  assigneeId?: string;

  @IsUUID()
  @IsOptional()
  hrId?: string;

  @IsUUID()
  @IsOptional()
  managerId?: string;

  @IsDateString()
  @IsOptional()
  dateFrom?: string;

  @IsDateString()
  @IsOptional()
  dateTo?: string;

  @IsString()
  @MaxLength(160)
  @IsOptional()
  search?: string;

  @IsUUID()
  @IsOptional()
  departmentId?: string;

  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim().toLowerCase() === 'true' : value,
  )
  @IsOptional()
  @IsBoolean()
  isManagerApproval?: boolean;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @IsOptional()
  page?: number;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @IsOptional()
  limit?: number;
}
