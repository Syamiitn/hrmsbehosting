import { Employee } from 'src/modules/employee/employee/entities/employee.entity';
export declare enum AttendanceStatus {
    PRESENT = "present",
    ABSENT = "absent",
    HALF_DAY = "half_day",
    LEAVE = "leave",
    HOLIDAY = "holiday",
    WFH = "wfh",
    LATE = "late",
    OVERTIME = "overtime",
    WEEKEND = "weekend"
}
export declare class AttendanceDay {
    id: string;
    assignUuid(): void;
    employeeId: string;
    date: string;
    status: AttendanceStatus;
    checkInTime?: string | null;
    checkOutTime?: string | null;
    workedMinutes: number;
    overtimeMinutes: number;
    lateMinutes: number;
    earlyLeaveMinutes: number;
    isApproved: boolean;
    approvedBy?: string | null;
    remarks?: string | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    correctionBy?: string | null;
    correctionId: string;
    managerId?: string;
    hrId?: string;
    employee: Employee;
}
