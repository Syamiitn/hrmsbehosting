import { IsNotEmpty, IsString, Matches, MaxLength,IsOptional ,IsArray,ValidateNested} from 'class-validator';
import { Type } from 'class-transformer';

class CompanyDto {
  @IsOptional()
  organizationId?: string;

  @IsOptional()
  name?: string;
}

export class CreateLocalizationDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  country: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(160)
  currency: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(32)
  @Matches(/^[A-Za-z0-9/.\-\s]+$/)
  dateFormat: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(160)
  shiftTemplate: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(64)
  timezone: string;

  @IsArray()
  @ValidateNested({ each: true })
  @IsOptional()
          @Type(() => CompanyDto)
          companies?: CompanyDto[];
}
