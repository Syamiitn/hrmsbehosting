import { EventEmitter2 } from '@nestjs/event-emitter';
import { AttendanceNotificationChannel, AttendanceNotificationType } from '../attendance-dashboard/dto/notify-attendance-issue.dto';
export interface AttendanceNotificationPayload {
    employeeId: string;
    actorId: string;
    type: AttendanceNotificationType;
    channel: AttendanceNotificationChannel;
    message?: string;
    metadata?: Record<string, any>;
}
export declare class AttendanceNotificationService {
    private readonly eventEmitter;
    private readonly logger;
    constructor(eventEmitter: EventEmitter2);
    dispatch(payload: AttendanceNotificationPayload): Promise<void>;
    notifyLateComer(payload: Omit<AttendanceNotificationPayload, 'type'>): Promise<void>;
    notifyFrequentLeave(payload: Omit<AttendanceNotificationPayload, 'type'>): Promise<void>;
}
