import { PartialType } from '@nestjs/mapped-types';
import { CreateEmployeeJobDetailsDto } from './create-employee-job-details.dto';

export class UpdateEmployeeJobDetailsDto extends PartialType(
  CreateEmployeeJobDetailsDto,
) {}
