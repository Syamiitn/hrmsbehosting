import { PartialType } from '@nestjs/mapped-types';
import { CreateAttendanceSyncDto } from './create-attendance-sync.dto';
export class UpdateAttendanceSyncDto extends PartialType(
  CreateAttendanceSyncDto,
) {}
