import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsDateString,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  Min,
  IsIn
} from 'class-validator';
import {
  TimeEntrySource,
  TimeEntryType,
} from '../entities/attendance-time-entry.entity';

export class CreateAttendanceTimeEntryDto {
  @IsString()
  employeeId: string;

  @IsDateString()
  date: string;

  @IsString()
  @IsNotEmpty()
  @Matches(/^\d{2}:\d{2}(:\d{2})?$/)
  startTime: string;

  @IsString()
  // @IsNotEmpty()
  // @Matches(/^\d{2}:\d{2}(:\d{2})?$/)
  @IsOptional()
  endTime: string;

  @IsEnum(TimeEntryType)
  @IsOptional()
  type?: TimeEntryType;

  @IsEnum(TimeEntrySource)
  @IsOptional()
  source?: TimeEntrySource;

  @IsBoolean()
  @IsOptional()
  isApproved?: boolean;

  @IsString()
  @IsOptional()
  approvedBy?: string;

  @IsString()
  @IsOptional()
  @MaxLength(1000)
  notes?: string;

  //new changes

  @IsString()
  @IsNotEmpty()
  hrId?: string;

  @IsString()
  @IsNotEmpty()
  managerId?: string;

  @IsString()
  @IsIn(['IN', 'OUT'])
  status: 'IN' | 'OUT';

  @IsString()
  @IsOptional()
  deviceId?: string;

  @IsString()
  @IsOptional()
  correctionId?: string;

  @IsString()
  @IsOptional()
  correctionBy?: string;


}
