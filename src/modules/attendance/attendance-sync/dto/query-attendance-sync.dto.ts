import { IsOptional, IsString, IsIn, IsDateString, IsBoolean, IsInt, Min } from 'class-validator';
import { Type, Transform } from 'class-transformer';

export class QueryAttendanceSyncDto {
  @IsOptional()
  @IsString()
  employeeId?: string;

  @IsOptional()
  @IsString()
  deviceId?: string;

  @IsOptional()
  @IsIn(['IN', 'OUT'])
  status?: 'IN' | 'OUT';

  @IsOptional()
  @IsIn(['BIOMETRIC', 'MANUAL', 'IMPORT'])
  source?: 'BIOMETRIC' | 'MANUAL' | 'IMPORT';

  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => value === 'true' || value === true)
  isValid?: boolean;

  @IsOptional()
  @IsDateString()
  dateFrom?: string; // filter start date

  @IsOptional()
  @IsDateString()
  dateTo?: string; // filter end date

  // Pagination
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit?: number;

  @IsOptional()
  @IsString()
  sortBy?: string; 

  @IsOptional()
  @IsIn(['ASC', 'DESC'])
  sortOrder?: 'ASC' | 'DESC';
}
