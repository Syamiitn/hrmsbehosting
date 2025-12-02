import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsInt,
  IsObject,
  IsOptional,
  IsUUID,
  Max,
  Min,
} from 'class-validator';

export class CreateOrganizationDesignationMappingDto {
  @IsUUID()
  organizationId: string;

  @IsUUID()
  designationId: string;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(10000)
  @IsOptional()
  order?: number;

  @IsOptional()
  @IsObject()
  metadata?: Record<string, any>;

  @IsUUID()
  @IsOptional()
  createdByUserId?: string;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}

