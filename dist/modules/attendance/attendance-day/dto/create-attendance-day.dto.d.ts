import { AttendanceStatus } from '../entities/attendance-day.entity';
export declare class CreateAttendanceDayDto {
    employeeId: string;
    date: string;
    status?: AttendanceStatus;
    checkInTime?: string;
    checkOutTime?: string;
    workedMinutes?: number;
    overtimeMinutes?: number;
    lateMinutes?: number;
    earlyLeaveMinutes?: number;
    isApproved?: boolean;
    approvedBy?: string;
    remarks?: string;
    hrId?: string | null;
    managerId?: string | null;
    correctionId?: string;
    correctionBy?: string | null;
}
