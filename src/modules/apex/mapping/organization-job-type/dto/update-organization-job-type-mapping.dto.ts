import { PartialType } from '@nestjs/mapped-types';
import { CreateOrganizationJobTypeMappingDto } from './create-organization-job-type-mapping.dto';

export class UpdateOrganizationJobTypeMappingDto extends PartialType(
  CreateOrganizationJobTypeMappingDto,
) {}

