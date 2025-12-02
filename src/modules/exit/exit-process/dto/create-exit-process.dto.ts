
import {
  IsBoolean,
  IsDateString,
  IsEnum,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';
import { ExitProcessStatus } from '../entities/exit-process.entity';

export class CreateExitProcessDto {
  @IsString()
  employeeId: string;

  @IsEnum(ExitProcessStatus)
  @IsOptional()
  status?: ExitProcessStatus;

  @IsDateString()
  startDate: string;

  @IsDateString()
  @IsOptional()
  plannedExitDate?: string;

  @IsDateString()
  @IsOptional()
  actualExitDate?: string;

  @IsDateString()
  @IsOptional()
  exitInterviewDate?: string;

  @IsString()
  @IsOptional()
  @MaxLength(2000)
  reason?: string;

  @IsBoolean()
  @IsOptional()
  assetsCleared?: boolean;

  @IsBoolean()
  @IsOptional()
  financeCleared?: boolean;

  @IsBoolean()
  @IsOptional()
  itCleared?: boolean;

  @IsBoolean()
  @IsOptional()
  hrCleared?: boolean;

  @IsBoolean()
  @IsOptional()
  managerCleared?: boolean;

  @IsString()
  @IsOptional()
  @MaxLength(2000)
  clearanceNotes?: string;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
