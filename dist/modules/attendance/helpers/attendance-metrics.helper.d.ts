import { AttendanceDay, AttendanceStatus } from '../attendance-day/entities/attendance-day.entity';
export interface AttendanceMetricsConfig {
    graceMinutes?: number;
    targetMinutes?: number;
}
export interface AttendanceSummary {
    presentDays: number;
    workingDays: number;
    absentDays: number;
    halfDayCount: number;
    lateCount: number;
    leaveDays: number;
    wfhDays: number;
    totalHours: number;
    onTimeCount: number;
    missingClockIn: string[];
    missingClockOut: string[];
    shortWorkingHours: string[];
    lateLoginsAdjusted: number;
    earlyDeparturesAdjusted: number;
}
export interface AttendanceExceptionSummary {
    missingClockIn: string[];
    missingClockOut: string[];
    shortWorkingHours: string[];
    lateLoginsAdjusted: number;
    earlyDeparturesAdjusted: number;
}
export interface AttendanceTrendPoint {
    date: string;
    present: number;
    absent: number;
    leave: number;
    late: number;
}
export interface MonthlyAbsenteeismPoint {
    month: string;
    present: number;
    absent: number;
    leave: number;
    late: number;
}
export interface AttendanceCalendarEntry {
    date: string;
    status: AttendanceStatus;
    color: string;
    checkInTime?: string | null;
    checkOutTime?: string | null;
    workedHours: number;
    allowCorrection: boolean;
}
export declare function isPresentStatus(status: AttendanceStatus): boolean;
export declare function summarizeAttendance(records: AttendanceDay[], config?: AttendanceMetricsConfig): AttendanceSummary;
export declare function calculateAttendancePercentage(summary: AttendanceSummary): number;
export declare function calculatePunctualityPercentage(summary: AttendanceSummary): number;
export declare function calculateAverageHours(summary: AttendanceSummary): number;
export declare function buildExceptionSummary(summary: AttendanceSummary): AttendanceExceptionSummary;
export declare function buildCalendarEntries(records: AttendanceDay[], config?: AttendanceMetricsConfig): AttendanceCalendarEntry[];
export declare function groupRecordsByEmployee(records: AttendanceDay[]): Record<string, AttendanceDay[]>;
export declare function buildDailyTrend(records: AttendanceDay[], startDate: string, endDate: string, graceMinutes?: number): AttendanceTrendPoint[];
export declare function buildMonthlyAbsenteeismTrend(records: AttendanceDay[]): MonthlyAbsenteeismPoint[];
export declare function buildMonthlyPresentPercentage(records: AttendanceDay[], year: number): {
    month: string;
    percentage: number;
}[];
export declare function calculateMetricsUsingShift(requestedCheckInTime?: string | null, requestedCheckOutTime?: string | null, shift?: any | null, graceMinutes?: number): Promise<{
    workedMinutes: number;
    lateMinutes: number;
    earlyLeaveMinutes: number;
    overtimeMinutes: number;
    status?: undefined;
} | {
    workedMinutes: number;
    lateMinutes: number;
    earlyLeaveMinutes: number;
    overtimeMinutes: number;
    status: AttendanceStatus.PRESENT | AttendanceStatus.ABSENT | AttendanceStatus.HALF_DAY;
}>;
export declare function buildAttendanceDistributionForManager(records: any[]): {
    category: string;
    range: string;
    employees: number;
    percentage: number;
}[];
