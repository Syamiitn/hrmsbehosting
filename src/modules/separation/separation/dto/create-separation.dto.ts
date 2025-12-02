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
} from 'class-validator';
import {
  AssetClearanceStatus,
  SeparationStatus,
  Types
} from '../entities/separation.entity';

export class CreateSeparationDto {
  @IsString()
  employeeId: string;

  @IsString()
  @IsOptional()
  managerId?: string;

  @IsDateString()
  intendedDate: string;

  @IsDateString()
  intendedLastWorkingDate: string;

  @IsDateString()
  @IsOptional()
  approvedLastWorkingDate?: string;

  @IsEnum(SeparationStatus)
  @IsOptional()
  status?: SeparationStatus;

  @IsString()
  @IsOptional()
  @Matches(/^[0-9a-fA-F-]{36}$/)
  tenantId?: string;

  @IsString()
  @IsOptional()
  @Matches(/^[0-9a-fA-F-]{36}$/)
  reasonId?: string;

  @IsString()
  @IsOptional()
  @MaxLength(4000)
  reasonNote?: string;

  @Type(() => Number)
  @IsInt()
  @Min(0)
  @IsOptional()
  noticePeriodDays?: number;

  @IsDateString()
  @IsOptional()
  noticePeriodStartDate?: string;

  @IsDateString()
  @IsOptional()
  noticePeriodEndDate?: string;

  @IsEnum(AssetClearanceStatus)
  @IsOptional()
  assetStatus?: AssetClearanceStatus;

  @IsString()
  @IsOptional()
  changedBy?: string;

  @IsDateString()
  @IsOptional()
  changedAt?: string;

  @IsString()
  @IsOptional()
  @MaxLength(4000)
  remarks?: string;

  @IsString()
  @IsOptional()
  finalizedBy?: string;

  @IsDateString()
  @IsOptional()
  finalizedAt?: string;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;

  @IsOptional()
  @IsString()
  hrId?: string;

  //new changes

  @IsEnum(Types)
  @IsNotEmpty()
  type?: Types;
  
  @IsBoolean()
  @IsOptional()
  ManagerApproval?: boolean;

  @IsBoolean()
  @IsOptional()
  hrApproval?: boolean;

  @IsOptional()
  @IsString()
  category?: string;

  @IsOptional()
  @IsString()
  supportingDetails?: string;
  
  
  



}
