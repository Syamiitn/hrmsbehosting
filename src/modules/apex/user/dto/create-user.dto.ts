import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsEmail,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { UserRole } from '../entities/user.entity';

export class CreateUserDto {

  @IsString()
  @IsOptional()
  employeeId: string;

  @IsEmail()
  @IsNotEmpty()
  @MaxLength(160)
  email: string;

  @IsString()
  @IsOptional()
  @Matches(/^\+[1-9]\d{7,14}$/, {
    message:
      'Phone number must be in valid international format (E.164), e.g. +14155552671 or +919876543210',
  })
  phone: string;

  @IsEnum(UserRole)
  @IsNotEmpty()
  role: UserRole;

  @IsString()
  @IsNotEmpty()
  @MinLength(8)
  @MaxLength(128)
  password: string;

  @IsBoolean()
  @IsOptional()
  isEmailVerified?: boolean;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;

  @IsBoolean()
  @IsOptional()
  twoFactorEnabled?: boolean;

  @IsEnum(['email', 'sms', 'all'] as const)
  @IsOptional()
  twoFactorMethod?: 'email' | 'sms' | 'all';
}
