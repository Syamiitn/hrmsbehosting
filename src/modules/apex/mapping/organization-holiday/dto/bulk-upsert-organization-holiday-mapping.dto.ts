import { Type } from 'class-transformer';
import { ArrayMinSize, IsArray, ValidateNested } from 'class-validator';
import { CreateOrganizationHolidayMappingDto } from './create-organization-holiday-mapping.dto';

export class BulkUpsertOrganizationHolidayMappingDto {
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateOrganizationHolidayMappingDto)
  entries: CreateOrganizationHolidayMappingDto[];
}

