import { PartialType } from '@nestjs/mapped-types';
import { CreateOrganizationLeaveTypeMappingDto } from './create-organization-leave-type-mapping.dto';

export class UpdateOrganizationLeaveTypeMappingDto extends PartialType(
  CreateOrganizationLeaveTypeMappingDto,
) {}

