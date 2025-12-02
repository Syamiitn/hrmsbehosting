import { Type } from 'class-transformer';
import {
  IsDateString,
  IsEnum,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';
import { AssignmentStatus } from '../entities/asset-assignment.entity';

export class CreateAssetAssignmentDto {
  @IsString()
  assetId: string;

  @IsString()
  employeeId: string;

  @IsDateString()
  @IsOptional()
  assignedAt?: string;

  @IsDateString()
  @IsOptional()
  dueDate?: string;

  @IsEnum(AssignmentStatus)
  @IsOptional()
  status?: AssignmentStatus;

  @IsString()
  @IsOptional()
  @MaxLength(120)
  conditionOnAssign?: string;

  @IsString()
  @IsOptional()
  @MaxLength(120)
  conditionOnReturn?: string;

  @IsString()
  @IsOptional()
  notes?: string;
}
