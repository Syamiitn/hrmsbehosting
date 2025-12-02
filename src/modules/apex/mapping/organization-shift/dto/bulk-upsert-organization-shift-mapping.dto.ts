import { Type } from 'class-transformer';
import { ArrayMinSize, IsArray, ValidateNested } from 'class-validator';
import { CreateOrganizationShiftMappingDto } from './create-organization-shift-mapping.dto';

export class BulkUpsertOrganizationShiftMappingDto {
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateOrganizationShiftMappingDto)
  entries: CreateOrganizationShiftMappingDto[];
}

