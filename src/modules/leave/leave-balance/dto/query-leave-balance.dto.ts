import { Type,Transform } from 'class-transformer';
import {
  IsBoolean,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
  Min,
} from 'class-validator';


export class QueryLeaveBalanceDto {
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
  @MaxLength(160)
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
  employeeId?: string;

 
  @IsString()
  @IsOptional()
  leaveTypeId?: string;

  @Transform(({ value }) => typeof value === 'string'?value.trim().toLowerCase()==='true':value)
  @IsBoolean()
  @IsOptional()
  isLimitReached?: boolean;

  @IsUUID()
  @IsOptional()
  hrId?: string;

  @IsUUID()
  @IsOptional()
  managerId?: string;

}
