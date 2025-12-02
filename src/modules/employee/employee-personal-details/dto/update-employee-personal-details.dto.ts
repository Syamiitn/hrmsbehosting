import { PartialType } from '@nestjs/mapped-types';
import { CreateEmployeePersonalDetailsDto } from './create-employee-personal-details.dto';

export class UpdateEmployeePersonalDetailsDto extends PartialType(
  CreateEmployeePersonalDetailsDto,
) {}
