import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsDateString,
  IsEnum,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';
import { Transform } from 'class-transformer';

import {
  TimeEntrySource,
  TimeEntryType,
} from '../entities/attendance-time-entry.entity';

export class QueryAttendanceTimeEntryDto {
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

  @IsString()
  @IsOptional()
  employeeId?: string;

  @IsDateString()
  @IsOptional()
  dateFrom?: string;

  @IsDateString()
  @IsOptional()
  dateTo?: string;

  @IsEnum(TimeEntryType)
  @IsOptional()
  type?: TimeEntryType;

  @IsEnum(TimeEntrySource)
  @IsOptional()
  source?: TimeEntrySource;

  @IsString()
  @MaxLength(120)
  @IsOptional()
  search?: string;

  @IsIn(['createdAt', 'date', 'startTime'])
  @IsOptional()
  sortBy?: 'createdAt' | 'date' | 'startTime';

  @IsIn(['ASC', 'DESC'])
  @IsOptional()
  sortOrder?: 'ASC' | 'DESC';

  //new changes

  //Transform query param string "true"/"false" to boolean
  @Transform(({ value }) => typeof value === 'string'?value.trim().toLowerCase()==='true':value)
  @IsBoolean()
  @IsOptional()
  isApproved?: boolean;

  @IsString()
  @IsOptional()
  hrId?: string;

  @IsString()
  @IsOptional()
  managerId?: string;
}
