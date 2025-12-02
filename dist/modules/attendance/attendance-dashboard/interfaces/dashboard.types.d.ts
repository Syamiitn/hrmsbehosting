import { AttendanceTrendPoint, AttendanceSummary, AttendanceExceptionSummary, AttendanceCalendarEntry, MonthlyAbsenteeismPoint } from '../../helpers/attendance-metrics.helper';
import { AttendanceCorrectionStage, AttendanceCorrectionStatus, AttendanceCorrectionType } from '../../attendance-correction/entities/attendance-correction.entity';
export interface AttendanceMetricSnapshot {
    attendancePercent: number;
    punctualityPercent: number;
    averageHoursPerDay: number;
}
export interface ShiftSnapshot {
    shift?: string | null;
    scheduledStart?: string | null;
    scheduledEnd?: string | null;
    workLocation?: string | null;
    workMode?: string | null;
}
export interface DateRange {
    startDate: string;
    endDate: string;
}
export interface CorrectionSummary {
    id: string;
    employeeId: string;
    employeeName?: string | null;
    date: string;
    type: AttendanceCorrectionType;
    status: AttendanceCorrectionStatus;
    stage: AttendanceCorrectionStage;
    submittedAt?: Date | null;
}
export interface TeamMemberSnapshot {
    employeeId: string;
    employeeName: string;
    department?: string | null;
    departmentId?: string | null;
    workLocation?: string | null;
    summary: AttendanceSummary;
    metrics: AttendanceMetricSnapshot;
}
export interface DepartmentSummary {
    departmentId: string | null;
    department: string | null;
    headCount: number;
    attendancePercent: number;
    lateRatePercent: number;
    leaveDays: number;
    absentDays: number;
    presentDays: number;
}
export interface EmployeeDashboardResponse {
    employeeId: string;
    period: DateRange;
    summary: AttendanceSummary;
    metrics: AttendanceMetricSnapshot;
    calendar: AttendanceCalendarEntry[];
    exceptions: AttendanceExceptionSummary;
    pendingCorrections: CorrectionSummary[];
    recentCorrections: CorrectionSummary[];
    shiftSnapshot?: ShiftSnapshot | null;
}
export interface AttendanceCategoryStat {
    category: string;
    range: string;
    employees: number;
    percentage: number;
}
export interface ManagerDashboardResponse {
    managerId: string;
    period: DateRange;
    teamSize: number;
    pendingApprovals: number;
    metrics: AttendanceMetricSnapshot;
    teamMembers: TeamMemberSnapshot[];
    highPriority: {
        lateComers: TeamMemberSnapshot[];
        frequentLeaveTakers: TeamMemberSnapshot[];
    };
    pendingCorrections: CorrectionSummary[];
    trend: AttendanceTrendPoint[];
    monthlyTrend: {
        month: string;
        percentage: number;
    }[];
    attendanceDistribution: AttendanceCategoryStat[];
    departmentWiseAttendance: DepartmentSummary[];
    analytics: {};
}
export interface HrDashboardResponse {
    period: DateRange;
    departmentSummary: DepartmentSummary[];
    absenteeismTrend: MonthlyAbsenteeismPoint[];
    frequentLateComers: TeamMemberSnapshot[];
    frequentLeaveTakers: TeamMemberSnapshot[];
    pendingCorrections: CorrectionSummary[];
    correctionStats: Record<string, number>;
}
