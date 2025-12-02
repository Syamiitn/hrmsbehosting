import { Transform, Type } from 'class-transformer';
import {
  IsBoolean,
  IsDateString,
  IsEnum,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';
import { LeaveRequestStatus } from '../entities/leave-request.entity';

export class QueryLeaveRequestDto {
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
  @IsOptional()
  leaveTypeId?: string;

  @IsEnum(LeaveRequestStatus)
  @IsOptional()
  status?: LeaveRequestStatus;

  @IsDateString()
  @IsOptional()
  startFrom?: string;

  @IsDateString()
  @IsOptional()
  endTo?: string;

  @IsString()
  @MaxLength(1000)
  @IsOptional()
  search?: string;

  @IsIn(['createdAt', 'startDate', 'endDate'])
  @IsOptional()
  sortBy?: 'createdAt' | 'startDate' | 'endDate';

  @IsIn(['ASC', 'DESC'])
  @IsOptional()
  sortOrder?: 'ASC' | 'DESC';

   @IsString()
  @IsOptional()
  managerId?: string;

  @IsString()
  @IsOptional()
  hrId?: string;

  //new changes 
  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => typeof value === 'string'?value.trim().toLowerCase()==='true':value)
  outdated?: boolean;
  //new changes
  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => typeof value === 'string'?value.trim().toLowerCase()==='true':value)
  overlapped?: boolean;


}
