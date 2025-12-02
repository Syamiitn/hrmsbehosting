import { IsInt, IsOptional, IsUUID, Min,IsString,IsBoolean,IsNotEmpty } from 'class-validator';

export class ConvertLeaveBalanceDto {
  @IsUUID()
  employeeId: string;

  @IsUUID()
  fromLeaveTypeId: string;
  @IsUUID()
  toLeaveTypeId: string;

  @IsInt()
  @Min(0)
  duration: number;

  @IsString()
    @IsOptional()
    reason?: string;

     @IsBoolean()
      @IsOptional()
      sandwichLeavePolicy?: boolean;

  
  @IsUUID()
  // @IsOptional()
  @IsNotEmpty()
  leaveRequestId?: string;

}
