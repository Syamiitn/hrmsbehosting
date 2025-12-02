import { Type } from 'class-transformer';
import {
  IsInt,
  IsOptional,
  IsUUID,
  Max,
  Min,
} from 'class-validator';

export class ManagerAttendanceDashboardQueryDto {
  @IsUUID()
  managerId: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(12)
  month?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(2000)
  @Max(2100)
  year?: number;

  @Type(() => Number)
  @IsInt()
  @Min(0)
  @IsOptional()
  graceMinutes?: number = 5;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @IsOptional()
  targetHoursPerDay?: number = 8;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  @IsOptional()
  lateThresholdPercent?: number = 15;
}
