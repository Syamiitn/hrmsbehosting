import { Type, Transform } from 'class-transformer';
import {
  IsBoolean,
  IsDateString,
  IsEnum,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { AttendanceStatus } from '../entities/attendance-day.entity';

export class QueryAttendanceDayDto {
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

  @IsEnum(AttendanceStatus)
  @IsOptional()
  status?: AttendanceStatus;

  @IsDateString()
  @IsOptional()
  dateFrom?: string;

  @IsDateString()
  @IsOptional()
  dateTo?: string;

  @IsString()
  @MaxLength(120)
  @IsOptional()
  search?: string;

  @IsIn(['createdAt', 'date', 'employeeId'])
  @IsOptional()
  sortBy?: 'createdAt' | 'date' | 'employeeId';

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

  @IsString()
  @IsOptional()
  departmentId?: string; 

  @Transform(({ value }) => value ? parseInt(value, 10) : undefined)
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(12)
  month?: number;

  @Transform(({ value }) => value ? parseInt(value, 10) : undefined)
  @IsOptional()
  @IsInt()
  year?: number;

}


