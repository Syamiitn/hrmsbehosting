import { Type } from 'class-transformer';
import { ArrayMinSize, IsArray, ValidateNested } from 'class-validator';
import { CreateOrganizationDepartmentMappingDto } from './create-organization-department-mapping.dto';

export class BulkUpsertOrganizationDepartmentMappingDto {
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateOrganizationDepartmentMappingDto)
  entries: CreateOrganizationDepartmentMappingDto[];
}

