import { IsInt, IsOptional, IsUUID, Min } from 'class-validator';

export class CreateLeaveBalanceDto {
  @IsUUID()
  employeeId: string;

  @IsUUID()
  leaveTypeId: string;

  @IsInt()
  @Min(0)
  totalDays: number;

  @IsInt()
  @Min(0)
  usedDays: number;

  @IsOptional()
  @IsInt()
  carryForward?: number;
}
