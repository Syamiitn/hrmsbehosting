import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsObject,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  IsArray,
  ValidateNested,
  Min,
} from 'class-validator';

class CompanyDto {
  @IsOptional()
  organizationId?: string;

  @IsOptional()
  name?: string;
}
export class CreateDesignationDto {
  @IsString()
  @IsOptional()
  id?: string;
  
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  name: string;

  @IsString()
  @IsOptional()
  @MaxLength(40)
  @Matches(/^[A-Za-z0-9_-]{2,40}$/)
  code?: string;

  @IsString()
  @IsOptional()
  @MaxLength(2000)
  description?: string;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @IsOptional()
  level?: number;

  @IsString()
  @IsNotEmpty()
  departmentId?: string;

  @IsBoolean()
  @IsOptional()
  isManagerial?: boolean;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;

  @IsArray()
    @ValidateNested({ each: true })
    @IsOptional()
    @Type(() => CompanyDto)
    companies?: CompanyDto[];
}
