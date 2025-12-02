import {
  IsBoolean,
  IsOptional,
  IsString,
  IsNumber,
  Min,
  IsObject,
  IsArray,
  ValidateNested
} from 'class-validator';
import { Type } from 'class-transformer';
import type { EligibilityRule } from '../interfaces/elegibility-rule.interface';

class CompanyDto {
  @IsOptional()
  organizationId?: string;

  @IsOptional()
  name?: string;
}

export class CreateLeaveTypeDto {
  @IsString()
  name: string;

  @IsString()
  code: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsString()
  leaveType: string;

  @IsString()
  accrualType: string;

  @IsOptional()
  @IsString()
  accrualRate?: string;

  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  maxDaysPerYear: number;

  @IsString()
  totalLeaves: string;

  @IsBoolean()
  allowHalfDay: boolean;

  @IsBoolean()
  proRataOnJoining: boolean;

  @IsBoolean()
  autoRestOnYearEnd: boolean;

  @IsBoolean()
  enableLeaveBalanceTracking: boolean;

  @IsBoolean()
  carryForward: boolean;

  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  maxCarryForward: number;

  @IsBoolean()
  requiresApproval: boolean;

  @IsBoolean()
  isPaid: boolean;

  @IsBoolean()
  isActive: boolean;

  @IsBoolean()
  isGloballyEligible: boolean;

  @IsOptional()
  @IsObject()
  @Type(() => Object)
  eligibilityRule?: EligibilityRule;

  //new changes
   @IsArray()
          @ValidateNested({ each: true })
          @IsOptional()
          @Type(() => CompanyDto)
          companies?: CompanyDto[];
}
