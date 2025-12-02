import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  ValidateNested,
  Min,
  IsBoolean,
} from 'class-validator';

class CompanyDto {
  @IsOptional()
  organizationId?: string;

  @IsOptional()
  name?: string;
}

export class CreateJobTypeDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(64)
  @Matches(/^[A-Z0-9-]{2,64}$/)
  code: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  category: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(64)
  jobType: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(64)
  payrollType: string;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  workingHours: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(64)
  status: string;

  @IsBoolean()
    @IsOptional()
    isActive?: boolean;

  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  example: string;

  

  @IsArray()
  @IsString({ each: true })
  @ArrayMaxSize(20)
  @IsOptional()
  benefits?: string[];

  @IsString()
  @MaxLength(2000)
  @IsOptional()
  countryRules?: string;
  @IsArray()
        @ValidateNested({ each: true })
        @IsOptional()
        @Type(() => CompanyDto)
        companies?: CompanyDto[];
}
