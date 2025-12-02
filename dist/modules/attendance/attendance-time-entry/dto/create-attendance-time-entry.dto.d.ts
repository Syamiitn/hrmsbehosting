import { TimeEntrySource, TimeEntryType } from '../entities/attendance-time-entry.entity';
export declare class CreateAttendanceTimeEntryDto {
    employeeId: string;
    date: string;
    startTime: string;
    endTime: string;
    type?: TimeEntryType;
    source?: TimeEntrySource;
    isApproved?: boolean;
    approvedBy?: string;
    notes?: string;
    hrId?: string;
    managerId?: string;
    status: 'IN' | 'OUT';
    deviceId?: string;
    correctionId?: string;
    correctionBy?: string;
}
