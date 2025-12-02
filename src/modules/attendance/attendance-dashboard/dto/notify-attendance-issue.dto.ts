import {
  IsEnum,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';

export enum AttendanceNotificationType {
  LATE = 'LATE',
  ABSENCE = 'ABSENCE',
  LEAVE = 'LEAVE',
  CUSTOM = 'CUSTOM',
}

export enum AttendanceNotificationChannel {
  IN_APP = 'IN_APP',
  EMAIL = 'EMAIL',
  BOTH = 'BOTH',
}

export class NotifyAttendanceIssueDto {
  @IsUUID()
  employeeId: string;

  @IsUUID()
  actorId: string;

  @IsEnum(AttendanceNotificationType)
  type: AttendanceNotificationType;

  @IsEnum(AttendanceNotificationChannel)
  channel: AttendanceNotificationChannel;

  @IsOptional()
  @IsString()
  message?: string;
}
