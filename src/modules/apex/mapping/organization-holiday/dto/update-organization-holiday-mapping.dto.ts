import { PartialType } from '@nestjs/mapped-types';
import { CreateOrganizationHolidayMappingDto } from './create-organization-holiday-mapping.dto';

export class UpdateOrganizationHolidayMappingDto extends PartialType(
  CreateOrganizationHolidayMappingDto,
) {}

