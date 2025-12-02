import { Type,Transform } from 'class-transformer';
import {
  IsBoolean,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  IsIn,
} from 'class-validator';
import { DocumentType } from '../entities/employee-document.entity';

export class QueryEmployeeDocumentDto {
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

  @IsEnum(DocumentType)
  @IsOptional()
  type?: DocumentType;

  @Transform(({ value }) => typeof value === 'string'?value.trim().toLowerCase()==='true':value)
  @IsBoolean()
  @IsOptional()
  isVerified?: boolean;

  @Transform(({ value }) => typeof value === 'string'?value.trim().toLowerCase()==='true':value)
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;

  @IsString()
  @MaxLength(160)
  @IsOptional()
  search?: string;

  @IsIn(['createdAt', 'issueDate', 'expiryDate'])
  @IsOptional()
  sortBy?: 'createdAt' | 'issueDate' | 'expiryDate';

  @IsIn(['ASC', 'DESC'])
  @IsOptional()
  sortOrder?: 'ASC' | 'DESC';
}
