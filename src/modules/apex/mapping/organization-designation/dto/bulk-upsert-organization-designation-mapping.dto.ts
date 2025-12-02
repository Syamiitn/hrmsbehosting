import { Type } from 'class-transformer';
import { ArrayMinSize, IsArray, ValidateNested } from 'class-validator';
import { CreateOrganizationDesignationMappingDto } from './create-organization-designation-mapping.dto';

export class BulkUpsertOrganizationDesignationMappingDto {
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateOrganizationDesignationMappingDto)
  entries: CreateOrganizationDesignationMappingDto[];
}

