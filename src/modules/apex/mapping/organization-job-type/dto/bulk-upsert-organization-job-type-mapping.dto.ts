import { Type } from 'class-transformer';
import { ArrayMinSize, IsArray, ValidateNested } from 'class-validator';
import { CreateOrganizationJobTypeMappingDto } from './create-organization-job-type-mapping.dto';

export class BulkUpsertOrganizationJobTypeMappingDto {
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateOrganizationJobTypeMappingDto)
  entries: CreateOrganizationJobTypeMappingDto[];
}

