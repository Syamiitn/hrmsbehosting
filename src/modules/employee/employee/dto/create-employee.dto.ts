import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsDateString,
  IsEnum,
  IsNotEmpty,
  IsNotEmptyObject,
  IsNumber,
  IsObject,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';
import {
  EmployeeStatus,
  EmploymentType,
  OnboardingStatus,
} from '../entities/employee.entity';

export class CreateEmployeeDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(40)
  employeeCode: string;

  @IsNumber()
  @IsNotEmpty()
  sequenceNumber?: number;

  @IsEnum(EmploymentType)
  @IsOptional()
  employmentType?: EmploymentType;

  @IsEnum(EmployeeStatus)
  @IsOptional()
  status?: EmployeeStatus;

  @IsDateString()
  hireDate: string;

  @IsDateString()
  @IsOptional()
  exitDate?: string | null;

  @IsBoolean()
  @IsNotEmpty()
  isCustom: boolean;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;

  @IsEnum(OnboardingStatus)
  @IsOptional()
  onboardingStatus?: OnboardingStatus;

  @IsString()
  @IsNotEmpty()
  //  @IsOptional()
  legalEntityId?: string | null;

  @IsString()
  // @IsNotEmpty()
@IsOptional()
  bussinessUnitId?: string | null;

  @IsObject()
  @IsNotEmptyObject()
  personalDetails: Record<string, any>;
}
