import { PartialType } from '@nestjs/mapped-types';
import { CreateEmployeeSalaryDetailsDto } from './create-employee-salary-details.dto';

export class UpdateEmployeeSalaryDetailsDto extends PartialType(
  CreateEmployeeSalaryDetailsDto,
) {}
