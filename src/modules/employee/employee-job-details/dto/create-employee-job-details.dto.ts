import { Transform, Type } from 'class-transformer';
import {
  IsDateString,
  IsEnum,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  Min,
  IsObject,
  IsNotEmpty,
} from 'class-validator';
import { UserRole } from '../entities/employee-job-details.entity';

export class CreateEmployeeJobDetailsDto {
  @IsString()
  employeeId: string;

  @IsString()
  @IsOptional()
  @MaxLength(160)
  jobTitle?: string;

  @IsString()
  @IsOptional()
  @MaxLength(80)
  jobLevel?: string;

  @IsString()
  @IsOptional()
  @MaxLength(40)
  jobGrade?: string;

  @IsString()
  @IsOptional()
  @MaxLength(80)
  band?: string;

  @IsString()
  @IsOptional()
  @MaxLength(80)
  costCenter?: string;

  // New fields
  @IsString()
  @IsOptional()
  @MaxLength(80)
  jobType?: string; // e.g., Full-Time

  @IsString()
  @IsOptional()
  legalEntityId?: string;

  @IsString()
  @IsOptional()
  legalEntity?: string;

  @IsEnum(['onsite', 'hybrid', 'remote'] as const)
  @IsOptional()
  workMode?: 'onsite' | 'hybrid' | 'remote';

  @IsString()
  @IsNotEmpty()
  // @MaxLength(160)
  // @Matches(/^[^@\s]+@[^@\s]+\.[^@\s]+$/)
  workEmail?: string;

  @IsString()
  @IsOptional()
  @Matches(/^\+[1-9]\d{7,14}$/, {
    message:
      'Phone number must be in valid international format (E.164), e.g. +14155552671 or +919876543210',
  })
  workPhone?: string;

  @IsObject()
  @IsOptional()
  workTimings?: Record<string, any>;

  @IsString()
  @IsOptional()
  reasonForJobChange?: string;

  @IsObject()
  @IsOptional()
  otherJobDetails?: Record<string, any>;

  @IsString()
  @IsOptional()
  shiftId?: string;

  @IsString()
  @IsOptional()
  shift?: string;

  @IsString()
  @IsOptional()
  departmentId?: string;

  @IsString()
  @IsOptional()
  department?: string;

  @IsString()
  @IsOptional()
  managerId?: string;

  @IsString()
  @IsOptional()
  manager?: string;

  @IsString()
  @IsOptional()
  hrId?: string;

  @IsString()
  @IsOptional()
  hr?: string;

  @IsString()
  @IsOptional()
  @MaxLength(160)
  workLocation?: string;

  @IsDateString()
  @IsOptional()
  effectiveFrom?: string;

  @IsDateString()
  @IsOptional()
  effectiveTo?: string;

  @IsDateString()
  @IsOptional()
  probationEndDate?: string;

  @IsDateString()
  @IsOptional()
  confirmationDate?: string;

  @IsOptional()
  isActive?: boolean;

  @IsString()
  @IsOptional()
  roleId?: string;

  @IsEnum(UserRole)
  @IsNotEmpty()
  @Transform(({ value }) => value?.toLowerCase())
  role: UserRole;
}
