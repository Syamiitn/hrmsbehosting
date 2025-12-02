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

export class CreateOrganizationHolidayMappingDto {
  @IsUUID()
  organizationId: string;

  @IsUUID()
  holidayId: string;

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

