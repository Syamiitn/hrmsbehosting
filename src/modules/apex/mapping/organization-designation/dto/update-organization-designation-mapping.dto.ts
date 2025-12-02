import { PartialType } from '@nestjs/mapped-types';
import { CreateOrganizationDesignationMappingDto } from './create-organization-designation-mapping.dto';

export class UpdateOrganizationDesignationMappingDto extends PartialType(
  CreateOrganizationDesignationMappingDto,
) {}

