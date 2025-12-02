import { IsUUID } from 'class-validator';

export class SubmitAttendanceCorrectionDto {
  @IsUUID()
  submitterId: string;
}
