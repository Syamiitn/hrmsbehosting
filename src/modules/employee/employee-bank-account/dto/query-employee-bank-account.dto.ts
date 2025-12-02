import { Type,Transform} from 'class-transformer';
import {
  IsBoolean,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';
import { AccountType } from '../entities/employee-bank-account.entity';

export class QueryEmployeeBankAccountDto {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @IsOptional()
  page?: number;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @IsOptional()
  limit?: number;

  @IsString()
  @IsOptional()
  employeeId?: string;

  @IsString()
  @MaxLength(120)
  @IsOptional()
  bankName?: string;

  @IsEnum(AccountType)
  @IsOptional()
  accountType?: AccountType;

  @Transform(({ value }) => typeof value === 'string'?value.trim().toLowerCase()==='true':value)
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;

  @IsString()
  @MaxLength(120)
  @IsOptional()
  search?: string;
}
