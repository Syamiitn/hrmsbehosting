import {
  IsBoolean,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateRoleDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  name: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  attendance?: string;

  @IsString()
  @IsOptional()
  exitProcess?: string;

  @IsString()
  @IsOptional()
  globalSettings?: string;

  @IsString()
  @IsOptional()
  onboarding?: string;

  @IsString()
  @IsOptional()
  payroll?: string;
  
  @IsString()
  @IsOptional()
  roll?: string;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
