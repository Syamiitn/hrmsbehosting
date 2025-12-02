export declare enum AttendanceNotificationType {
    LATE = "LATE",
    ABSENCE = "ABSENCE",
    LEAVE = "LEAVE",
    CUSTOM = "CUSTOM"
}
export declare enum AttendanceNotificationChannel {
    IN_APP = "IN_APP",
    EMAIL = "EMAIL",
    BOTH = "BOTH"
}
export declare class NotifyAttendanceIssueDto {
    employeeId: string;
    actorId: string;
    type: AttendanceNotificationType;
    channel: AttendanceNotificationChannel;
    message?: string;
}
