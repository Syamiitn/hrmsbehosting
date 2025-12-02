import { IsOptional, IsString, IsBoolean, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class OrgInfoDto {
  @IsString() @IsOptional() orgName?: string;
  @IsString() @IsOptional() legalEntityName?: string;
  @IsString() @IsOptional() contactEmail?: string;
  @IsString() @IsOptional() contactNumber?: string;
  @IsString() @IsOptional() country?: string;
  @IsString() @IsOptional() type?: string;
}

class RegistrationDto {
  @IsString() @IsOptional() cin?: string;
  @IsString() @IsOptional() gstin?: string;
  @IsString() @IsOptional() pan?: string;
  @IsString() @IsOptional() tan?: string;
  @IsString() @IsOptional() currency?: string;
  @IsString() @IsOptional() timezone?: string;
}

class StatutoryDto {
  @IsBoolean() @IsOptional() esi?: boolean;
  @IsBoolean() @IsOptional() pfEpf?: boolean;
  @IsBoolean() @IsOptional() gratuity?: boolean;
  @IsBoolean() @IsOptional() includeHolidays?: boolean;
}

class DocumentsDto {
  @IsOptional() required?: Record<string, string>;
  @IsOptional() additional?: string[];
}

export class UpdateOrganizationDto {
  @ValidateNested() @Type(() => OrgInfoDto) @IsOptional() orgInfo?: OrgInfoDto;
  @ValidateNested() @Type(() => RegistrationDto) @IsOptional() registration?: RegistrationDto;
  @ValidateNested() @Type(() => StatutoryDto) @IsOptional() statutory?: StatutoryDto;
  @ValidateNested() @Type(() => DocumentsDto) @IsOptional() documents?: DocumentsDto;
}
