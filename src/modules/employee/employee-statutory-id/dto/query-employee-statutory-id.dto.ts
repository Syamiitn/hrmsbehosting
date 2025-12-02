import { Type,Transform } from 'class-transformer';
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
import { StatutoryIdType } from '../entities/employee-statutory-id.entity';

export class QueryEmployeeStatutoryIdDto {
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

  @IsEnum(StatutoryIdType)
  @IsOptional()
  type?: StatutoryIdType;

  @IsString()
  @MaxLength(3)
  @IsOptional()
  country?: string;

  @Transform(({ value }) => typeof value === 'string'?value.trim().toLowerCase()==='true':value)
  @IsBoolean()
  @IsOptional()
  isVerified?: boolean;

  @Transform(({ value }) => typeof value === 'string'?value.trim().toLowerCase()==='true':value)
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;

  @IsString()
  @MaxLength(120)
  @IsOptional()
  search?: string;

  @IsDateString()
  @IsOptional()
  issueFrom?: string;

  @IsDateString()
  @IsOptional()
  issueTo?: string;

  @IsDateString()
  @IsOptional()
  expiryFrom?: string;

  @IsDateString()
  @IsOptional()
  expiryTo?: string;

  @IsIn(['createdAt', 'expiryDate', 'idNumber'])
  @IsOptional()
  sortBy?: 'createdAt' | 'expiryDate' | 'idNumber';

  @IsIn(['ASC', 'DESC'])
  @IsOptional()
  sortOrder?: 'ASC' | 'DESC';
}
