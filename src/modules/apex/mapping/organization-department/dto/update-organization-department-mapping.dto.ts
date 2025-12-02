import { PartialType } from '@nestjs/mapped-types';
import { CreateOrganizationDepartmentMappingDto } from './create-organization-department-mapping.dto';

export class UpdateOrganizationDepartmentMappingDto extends PartialType(
  CreateOrganizationDepartmentMappingDto,
) {}

