import {
  IsString,
  IsOptional,
  IsNotEmpty,
  IsArray,
  ValidateNested,
  IsBoolean,
  IsDate,
  IsObject,
  IsNotEmptyObject,
} from 'class-validator';
import { Type } from 'class-transformer';
class CompanyDto {
  @IsNotEmpty()
  organizationId?: string;

  @IsNotEmpty()
  name?: string;
}
export class CreateDepartmentDto {
  
  @IsString()
  @IsOptional()
  id?: string;

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  code: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;

  @IsArray()
  @ValidateNested({ each: true })
  @IsOptional()
  @Type(() => CompanyDto)
  companies?: CompanyDto[];
}
