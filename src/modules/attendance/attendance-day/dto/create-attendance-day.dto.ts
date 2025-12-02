import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsDateString,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  Min,
  IsNotEmpty,
} from 'class-validator';
import { AttendanceStatus } from '../entities/attendance-day.entity';

export class CreateAttendanceDayDto {
  @IsString()
  employeeId: string;

  @IsDateString()
  date: string;

  @IsEnum(AttendanceStatus)
  @IsOptional()
  status?: AttendanceStatus;

  @IsString()
  @IsOptional()
  @Matches(/^\d{2}:\d{2}(:\d{2})?$/)
  checkInTime?: string;

  @IsString()
  @IsOptional()
  @Matches(/^\d{2}:\d{2}(:\d{2})?$/)
  checkOutTime?: string;

  @Type(() => Number)
  @IsInt()
  @Min(0)
  @IsOptional()
  workedMinutes?: number;

  @Type(() => Number)
  @IsInt()
  @Min(0)
  @IsOptional()
  overtimeMinutes?: number;

  @Type(() => Number)
  @IsInt()
  @Min(0)
  @IsOptional()
  lateMinutes?: number;

  @Type(() => Number)
  @IsInt()
  @Min(0)
  @IsOptional()
  earlyLeaveMinutes?: number;

  @IsBoolean()
  @IsOptional()
  isApproved?: boolean;

  @IsString()
  @IsOptional()
  approvedBy?: string;

  @IsString()
  @IsOptional()
  @MaxLength(1000)
  remarks?: string;

   //new changes
  
    @IsString()
    @IsNotEmpty()
    hrId?: string |null;
  
    @IsString()
    @IsNotEmpty()
    managerId?: string|null;
  
    @IsString()
    @IsOptional()
    correctionId?: string;
  
    @IsString()
    @IsOptional()
    correctionBy?: string|null;
  
  
}
