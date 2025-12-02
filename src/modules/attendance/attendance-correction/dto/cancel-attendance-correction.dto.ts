import { IsUUID } from 'class-validator';

export class CancelAttendanceCorrectionDto {
  @IsUUID()
  actorId: string;
}
