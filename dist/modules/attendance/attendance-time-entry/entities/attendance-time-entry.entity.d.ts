import { Employee } from 'src/modules/employee/employee/entities/employee.entity';
export declare enum TimeEntryType {
    WORK = "work",
    BREAK = "break",
    OVERTIME = "overtime"
}
export declare enum TimeEntrySource {
    MANUAL = "manual",
    SYSTEM = "system"
}
export declare class AttendanceTimeEntry {
    id: string;
    assignUuid(): void;
    employeeId: string;
    date: string;
    startTime: string;
    endTime: string;
    durationMinutes: number;
    type: TimeEntryType;
    source: TimeEntrySource;
    isApproved: boolean;
    approvedBy?: string | null;
    notes?: string | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    deviceId: string;
    status: 'IN' | 'OUT';
    managerId?: string;
    hrId?: string;
    correctionBy?: string | null;
    correctionId: string;
    employee: Employee;
}
