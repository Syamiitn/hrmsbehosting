import { Type } from 'class-transformer';
import { ArrayMinSize, IsArray, ValidateNested } from 'class-validator';
import { CreateOrganizationPolicyMappingDto } from './create-organization-policy-mapping.dto';

export class BulkUpsertOrganizationPolicyMappingDto {
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateOrganizationPolicyMappingDto)
  entries: CreateOrganizationPolicyMappingDto[];
}

