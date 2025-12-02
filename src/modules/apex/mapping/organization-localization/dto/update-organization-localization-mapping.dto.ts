import { PartialType } from '@nestjs/mapped-types';
import { CreateOrganizationLocalizationMappingDto } from './create-organization-localization-mapping.dto';

export class UpdateOrganizationLocalizationMappingDto extends PartialType(
  CreateOrganizationLocalizationMappingDto,
) {}

