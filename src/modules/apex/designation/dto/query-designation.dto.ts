import { Type,Transform } from 'class-transformer';
import {
  IsBoolean,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class QueryDesignationDto {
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
  @MaxLength(160)
  @IsOptional()
  search?: string;

  @IsString()
  @IsOptional()
  departmentId?: string;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @IsOptional()
  minLevel?: number;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @IsOptional()
  maxLevel?: number;

  @Transform(({ value }) => typeof value === 'string'?value.trim().toLowerCase()==='true':value)
  @IsBoolean()
  @IsOptional()
  isManagerial?: boolean;

  @Transform(({ value }) => typeof value === 'string'?value.trim().toLowerCase()==='true':value)
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;

  @IsIn(['createdAt', 'name', 'level'])
  @IsOptional()
  sortBy?: 'createdAt' | 'name' | 'level';

  @IsIn(['ASC', 'DESC'])
  @IsOptional()
  sortOrder?: 'ASC' | 'DESC';
}
