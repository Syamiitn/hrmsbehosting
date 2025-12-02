import { Injectable, Logger } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import {
  AttendanceNotificationChannel,
  AttendanceNotificationType,
} from '../attendance-dashboard/dto/notify-attendance-issue.dto';

export interface AttendanceNotificationPayload {
  employeeId: string;
  actorId: string;
  type: AttendanceNotificationType;
  channel: AttendanceNotificationChannel;
  message?: string;
  metadata?: Record<string, any>;
}

@Injectable()
export class AttendanceNotificationService {
  private readonly logger = new Logger(AttendanceNotificationService.name);

  constructor(private readonly eventEmitter: EventEmitter2) {}

  async dispatch(payload: AttendanceNotificationPayload): Promise<void> {
    this.eventEmitter.emit('attendance.notification', payload);
    this.logger.debug(
      `Attendance notification queued for ${payload.employeeId} via ${payload.channel}`,
    );
  }

  async notifyLateComer(
    payload: Omit<AttendanceNotificationPayload, 'type'>,
  ): Promise<void> {
    await this.dispatch({ ...payload, type: AttendanceNotificationType.LATE });
  }

  async notifyFrequentLeave(
    payload: Omit<AttendanceNotificationPayload, 'type'>,
  ): Promise<void> {
    await this.dispatch({ ...payload, type: AttendanceNotificationType.LEAVE });
  }
}