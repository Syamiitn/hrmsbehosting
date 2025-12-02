import { PartialType } from '@nestjs/mapped-types';
import { CreateAttendanceCorrectionDto } from './create-attendance-correction.dto';

export class UpdateAttendanceCorrectionDto extends PartialType(
  CreateAttendanceCorrectionDto,
) {}
