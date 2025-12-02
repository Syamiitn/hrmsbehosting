import { Type } from 'class-transformer';
import {
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  Min,
} from 'class-validator';

export class QueryJobTypeDto {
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
  @MaxLength(120)
  @IsOptional()
  search?: string;

  @IsString()
  @MaxLength(120)
  @IsOptional()
  category?: string;

  @IsString()
  @MaxLength(64)
  @IsOptional()
  jobType?: string;

  @IsString()
  @MaxLength(64)
  @IsOptional()
  payrollType?: string;

  @IsString()
  @MaxLength(64)
  @IsOptional()
  status?: string;

  @IsString()
  @Matches(/^(code|category|jobType|payrollType|workingHours|createdAt)$/)
  @IsOptional()
  sortBy?:
    | 'code'
    | 'category'
    | 'jobType'
    | 'payrollType'
    | 'workingHours'
    | 'createdAt';

  @IsString()
  @IsIn(['ASC', 'DESC'])
  @IsOptional()
  sortOrder?: 'ASC' | 'DESC';
}
