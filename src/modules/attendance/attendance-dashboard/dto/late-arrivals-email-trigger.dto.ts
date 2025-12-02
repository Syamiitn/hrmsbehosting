import { IsUUID, IsString, IsNumber, IsOptional, IsEmail } from 'class-validator';

export class EmailTriggerDto {
  @IsOptional()
  @IsUUID()
  employeeId?: string;

  @IsOptional()
  @IsString()
  employeeName?: string|null|undefined;

  @IsOptional()
  @IsEmail()
  employeeEmail?: string|null|undefined;

  @IsOptional()
  @IsUUID()
  departmentId?: string|undefined;

  @IsOptional()
  @IsString()
  departmentName?: string|null;

  @IsOptional()
  @IsNumber()
  lateCount?: number;
}
