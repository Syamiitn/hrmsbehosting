import { Type } from 'class-transformer';
import { ArrayMinSize, IsArray, ValidateNested } from 'class-validator';
import { CreateOrganizationLocalizationMappingDto } from './create-organization-localization-mapping.dto';

export class BulkUpsertOrganizationLocalizationMappingDto {
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateOrganizationLocalizationMappingDto)
  entries: CreateOrganizationLocalizationMappingDto[];
}

