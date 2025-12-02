import { PartialType } from '@nestjs/mapped-types';
import { CreateOrganizationShiftMappingDto } from './create-organization-shift-mapping.dto';

export class UpdateOrganizationShiftMappingDto extends PartialType(
  CreateOrganizationShiftMappingDto,
) {}

