import { Type } from 'class-transformer';
import { ArrayMinSize, IsArray, ValidateNested } from 'class-validator';
import { CreateOrganizationLeaveTypeMappingDto } from './create-organization-leave-type-mapping.dto';

export class BulkUpsertOrganizationLeaveTypeMappingDto {
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateOrganizationLeaveTypeMappingDto)
  entries: CreateOrganizationLeaveTypeMappingDto[];
}

