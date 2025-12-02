import { IsUUID, IsNumber, IsOptional, IsString, IsBoolean, IsDateString } from 'class-validator';

export class AdjustLeaveBalanceDto {
  @IsUUID()
  employeeId: string;

  @IsUUID()
  leaveTypeId: string;

  @IsNumber()
  adjustment: number;

  @IsString()
  reason: string;

  @IsString()
  @IsOptional()
  reference?: string;

  @IsUUID()
  createdByUserId: string;

  @IsBoolean()
  @IsOptional()
  isCompOff?: boolean = false;  

  @IsDateString()
  @IsOptional()
  earnedFrom?: string;
}
