import { PartialType } from '@nestjs/mapped-types';
import { CreateOrganizationPolicyMappingDto } from './create-organization-policy-mapping.dto';

export class UpdateOrganizationPolicyMappingDto extends PartialType(
  CreateOrganizationPolicyMappingDto,
) {}

