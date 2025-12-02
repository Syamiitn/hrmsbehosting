import { IsInt, IsOptional, IsUUID } from 'class-validator';

export class UpdateLeaveBalanceDto {
  @IsUUID()
  id: string;

  @IsOptional()
  @IsInt()
  totalDays?: number;

  @IsOptional()
  @IsInt()
  usedDays?: number;

  @IsOptional()
  @IsInt()
  carryForward?: number;
}
