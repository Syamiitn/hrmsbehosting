import {
  IsString,
  IsUUID,
  IsNotEmpty,
  IsOptional,
  IsIn,
  IsBoolean,
  IsDateString,
  MaxLength,
} from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateAttendanceSyncDto {
  @IsString()
  @IsNotEmpty()
  employeeId: string;

  @IsDateString()
  timestamp: string; 

  @IsString()
  @IsNotEmpty()
  deviceId: string;

  @IsIn(['IN', 'OUT'])
  status: 'IN' | 'OUT';

  @IsOptional()
  @IsIn(['BIOMETRIC', 'MANUAL', 'IMPORT'])
  source?: 'BIOMETRIC' | 'MANUAL' | 'IMPORT';

  @IsOptional()
  @IsString()
  @MaxLength(100)
  syncReference?: string;

  @IsOptional()
  @IsBoolean()
  isValid?: boolean;

  @IsOptional()
  @IsString()
  resolutionNote?: string;
}
