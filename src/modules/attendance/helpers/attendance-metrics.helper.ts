import {
  AttendanceDay,
  AttendanceStatus,
} from '../attendance-day/entities/attendance-day.entity';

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

export function isPresentStatus(status: AttendanceStatus): boolean {
  return (
    status === AttendanceStatus.PRESENT ||
    status === AttendanceStatus.WFH ||
    status === AttendanceStatus.HALF_DAY
  );
}

export function summarizeAttendance(
  records: AttendanceDay[],
  config: AttendanceMetricsConfig = {},
): AttendanceSummary {
  const targetMinutes = config.targetMinutes ?? 8 * 60;
  const graceMinutes = config.graceMinutes ?? 0;

  let presentDays = 0;
  let workingDays = 0;
  let absentDays = 0;
  let halfDayCount = 0;
  let lateCount = 0;
  let totalHours = 0;
  let leaveDays = 0;
  let wfhDays = 0;
  let onTimeCount = 0;
  let lateLoginsAdjusted = 0;
  let earlyDeparturesAdjusted = 0;

  const missingClockIn: string[] = [];
  const missingClockOut: string[] = [];
  const shortWorkingHours: string[] = [];

  records.forEach((record) => {
    if (record.status !== AttendanceStatus.HOLIDAY) {
      workingDays += 1;
    }
    if (record.status === AttendanceStatus.ABSENT) {
      absentDays += 1;
    }
    if (record.status === AttendanceStatus.LEAVE) {
      leaveDays += 1;
    }
    if (record.status === AttendanceStatus.WFH) {
      wfhDays += 1;
    }
    if (isPresentStatus(record.status)) {
      if (record.status === AttendanceStatus.HALF_DAY) {
        presentDays += 0.5;
        halfDayCount += 1;
      } else {
        presentDays += 1;
      }
      const workedHours = record.workedMinutes / 60;
      totalHours += workedHours;
      if ((record.lateMinutes ?? 0) <= graceMinutes) {
        onTimeCount += 1;
      } else {
        lateCount += 1;
      }
      if (record.workedMinutes < targetMinutes) {
        shortWorkingHours.push(record.date);
      }
    }
    // if (!record.checkInTime && isPresentStatus(record.status)) {
    //   missingClockIn.push(record.date);
    // }
    // if (!record.checkOutTime && isPresentStatus(record.status)) {
    //   missingClockOut.push(record.date);
    // }
    if (!record.checkInTime) {
      missingClockIn.push(record.date);
    }
    if (!record.checkOutTime) {
      missingClockOut.push(record.date);
    }
    
    if (record.lateMinutes > 0 && record.isApproved) {
      lateLoginsAdjusted += 1;
    }
    if (record.earlyLeaveMinutes > 0 && record.isApproved) {
      earlyDeparturesAdjusted += 1;
    }
  });

  return {
    presentDays,
    workingDays,
    absentDays,
    halfDayCount,
    lateCount,
    leaveDays,
    wfhDays,
    totalHours: Math.round(totalHours * 100) / 100,
    onTimeCount,
    missingClockIn,
    missingClockOut,
    shortWorkingHours,
    lateLoginsAdjusted,
    earlyDeparturesAdjusted,
  };
}

export function calculateAttendancePercentage(
  summary: AttendanceSummary,
): number {
  if (!summary.workingDays) return 0;
  return roundToOneDecimal((summary.presentDays / summary.workingDays) * 100);
}

export function calculatePunctualityPercentage(
  summary: AttendanceSummary,
): number {
  if (!summary.workingDays) return 0;
  return roundToOneDecimal((summary.onTimeCount / summary.workingDays) * 100);
}

export function calculateAverageHours(summary: AttendanceSummary): number {
  if (!summary.presentDays) return 0;
  return roundToTwoDecimal(summary.totalHours / summary.presentDays);
}

export function buildExceptionSummary(
  summary: AttendanceSummary,
): AttendanceExceptionSummary {
  return {
    missingClockIn: summary.missingClockIn,
    missingClockOut: summary.missingClockOut,
    shortWorkingHours: summary.shortWorkingHours,
    lateLoginsAdjusted: summary.lateLoginsAdjusted,
    earlyDeparturesAdjusted: summary.earlyDeparturesAdjusted,
  };
}

export function buildCalendarEntries(
  records: AttendanceDay[],
  config: AttendanceMetricsConfig = {},
): AttendanceCalendarEntry[] {
  const graceMinutes = config.graceMinutes ?? 0;
  return records.map((record) => {
    const workedHours = Math.round((record.workedMinutes / 60) * 100) / 100;
    const color = colorForEntry(
      record.status,
      record.lateMinutes ?? 0,
      graceMinutes,
    );
    const allowCorrection =
      !record.checkInTime ||
      !record.checkOutTime ||
      record.status === AttendanceStatus.ABSENT;

    return {
      date: record.date,
      status: record.status,
      color,
      checkInTime: record.checkInTime,
      checkOutTime: record.checkOutTime,
      workedHours,
      allowCorrection,
    };
  });
}

function colorForEntry(
  status: AttendanceStatus,
  lateMinutes: number,
  graceMinutes: number,
): string {
  if (status === AttendanceStatus.ABSENT) return 'red';
  if (status === AttendanceStatus.HOLIDAY) return 'gray';
  if (status === AttendanceStatus.LEAVE) return 'blue';
  if (status === AttendanceStatus.HALF_DAY) return 'orange';
  if (lateMinutes > graceMinutes) return 'orange';
  return 'green';
}

export function groupRecordsByEmployee(
  records: AttendanceDay[],
): Record<string, AttendanceDay[]> {
  return records.reduce<Record<string, AttendanceDay[]>>((acc, record) => {
    if (!acc[record.employeeId]) {
      acc[record.employeeId] = [];
    }
    acc[record.employeeId].push(record);
    return acc;
  }, {});
}

export function buildDailyTrend(
  records: AttendanceDay[],
  startDate: string,
  endDate: string,
  graceMinutes = 0,
): AttendanceTrendPoint[] {
  const byDate = records.reduce<Record<string, AttendanceDay[]>>(
    
    (acc, record) => {
      if (!acc[record.date]) {
        acc[record.date] = [];
      }
      acc[record.date].push(record);
      return acc;
    },
    {},
  );

  const trend: AttendanceTrendPoint[] = [];
  const cursor = new Date(`${startDate}T00:00:00.000Z`);
  const boundary = new Date(`${endDate}T23:59:59.000Z`);

  while (cursor <= boundary) {
    const key = cursor.toISOString().slice(0, 10);
    const dayRecords = byDate[key] ?? [];
    const present = dayRecords.filter((d) => isPresentStatus(d.status)).length;
    const absent = dayRecords.filter(
      (d) => d.status === AttendanceStatus.ABSENT,
    ).length;
    const leave = dayRecords.filter(
      (d) => d.status === AttendanceStatus.LEAVE,
    ).length;
    const late = dayRecords.filter(
      (d) => (d.lateMinutes ?? 0) > graceMinutes && isPresentStatus(d.status),
    ).length;

    trend.push({ date: key, present, absent, leave, late });
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }

  return trend;
}

export function buildMonthlyAbsenteeismTrend(
  records: AttendanceDay[],
): MonthlyAbsenteeismPoint[] {
  const buckets = records.reduce<Record<string, MonthlyAbsenteeismPoint>>(
    (acc, record) => {
      const month = record.date.slice(0, 7);
      if (!acc[month]) {
        acc[month] = {
          month,
          present: 0,
          absent: 0,
          leave: 0,
          late: 0,
        };
      }
      if (isPresentStatus(record.status)) {
        acc[month].present += 1;
        if ((record.lateMinutes ?? 0) > 0) {
          acc[month].late += 1;
        }
      } else if (record.status === AttendanceStatus.ABSENT) {
        acc[month].absent += 1;
      } else if (record.status === AttendanceStatus.LEAVE) {
        acc[month].leave += 1;
      }
      return acc;
    },
    {},
  );

  return Object.values(buckets).sort((a, b) => a.month.localeCompare(b.month));
}

function roundToOneDecimal(value: number): number {
  return Math.round(value * 10) / 10;
}

function roundToTwoDecimal(value: number): number {
  return Math.round(value * 100) / 100;
}
function toDateTime(time: string): Date {
  return new Date(`2000-01-01T${time}:00`);
}

//monthly trend for manager

export function buildMonthlyPresentPercentage(
  records: AttendanceDay[],
  year: number,
) {
  const result: { month: string; percentage: number }[] = [];

  for (let month = 0; month < 12; month++) {
    const monthLabel = new Date(year, month)
      .toLocaleString('en-US', { month: 'short' });

    // Records only for this month
    const monthRecords = records.filter((rec) => {
      const d = new Date(rec.date);
      return d.getUTCFullYear() === year && d.getUTCMonth() === month;
    });

    //Count only WORKING days (exclude holidays)
    const workingDays = monthRecords.filter(
      (r) => r.status !== AttendanceStatus.HOLIDAY,
    );

    const totalWorkingDays = workingDays.length;

    //Count present only from working days
    const present = workingDays.filter((r) =>
      isPresentStatus(r.status),
    ).length;

    const percentage =
      totalWorkingDays > 0
        ? Math.round((present / totalWorkingDays) * 100)
        : 0;

    result.push({
      month: monthLabel,
      percentage,
    });
  }

  return result;
}


export async function calculateMetricsUsingShift(
  requestedCheckInTime: string | null = null,
  requestedCheckOutTime: string | null = null,
  shift: any | null = null,
  graceMinutes = 0,
) {
  // If shift is null, return zeros
  if (!shift || !shift.start || !shift.end) {
    return {
      workedMinutes: 0,
      lateMinutes: 0,
      earlyLeaveMinutes: 0,
      overtimeMinutes: 0,
    };
  }

  const today = new Date();

  // Parse shift start and end
  const [sh, sm, ss] = shift.start.split(':').map(Number);
  const [eh, em, es] = shift.end.split(':').map(Number);

  const shiftStartDate = new Date(today);
  shiftStartDate.setHours(sh, sm, ss || 0, 0);

  const shiftEndDate = new Date(today);
  shiftEndDate.setHours(eh, em, es || 0, 0);

  // Use requested times or default to shift times
  const [ch, cm] = requestedCheckInTime
    ? requestedCheckInTime.split(':').map(Number)
    : [sh, sm];

  const [coh, com] = requestedCheckOutTime
    ? requestedCheckOutTime.split(':').map(Number)
    : [eh, em];

  const checkInDate = new Date(today);
  checkInDate.setHours(ch, cm, 0, 0);

  const checkOutDate = new Date(today);
  checkOutDate.setHours(coh, com, 0, 0);

  // Ensure checkOut is after checkIn
  if (checkOutDate < checkInDate) {
    checkOutDate.setDate(checkOutDate.getDate() + 1); // handle overnight shifts
  }

  // Worked Minutes
  const workedMinutes = Math.max(
    0,
    Math.floor((checkOutDate.getTime() - checkInDate.getTime()) / 60000),
  );

  console.log(workedMinutes,checkInDate,checkOutDate)

  // Late Minutes
  const lateMinutes =
    checkInDate > shiftStartDate
      ? Math.max(
          0,
          Math.floor(
            (checkInDate.getTime() - shiftStartDate.getTime()) / 60000,
          ) - graceMinutes,
        )
      : 0;

  // Early Leave Minutes
  const earlyLeaveMinutes =
    checkOutDate < shiftEndDate
      ? Math.floor((shiftEndDate.getTime() - checkOutDate.getTime()) / 60000)
      : 0;

  // Overtime Minutes
  const overtimeMinutes =
    checkOutDate > shiftEndDate
      ? Math.floor((checkOutDate.getTime() - shiftEndDate.getTime()) / 60000)
      : 0;

    //calculate status

    const totalShiftMinutes = Math.floor(
    (shiftEndDate.getTime() - shiftStartDate.getTime()) / 60000,
  );

  const halfShiftMinutes = totalShiftMinutes / 2;

  let status: AttendanceStatus;

  if (workedMinutes === 0) {
    status = AttendanceStatus.ABSENT;
  } else if (workedMinutes <= halfShiftMinutes) {
    status = AttendanceStatus.HALF_DAY;
  } else {
    status = AttendanceStatus.PRESENT; 
  }

  return { workedMinutes, lateMinutes, earlyLeaveMinutes, overtimeMinutes ,status};
}

//attendance distribution
export function buildAttendanceDistributionForManager(
  records: any[]
) {
  // Group by employee
  const employeeMap: Record<string, { present: number; working: number }> = {};

  records.forEach((rec) => {
    if (!employeeMap[rec.employeeId]) {
      employeeMap[rec.employeeId] = { present: 0, working: 0 };
    }

    // Exclude holidays
    if (rec.status !== AttendanceStatus.HOLIDAY) {
      employeeMap[rec.employeeId].working += 1;
    }

    // Count present
    if (rec.status === AttendanceStatus.PRESENT) {
      employeeMap[rec.employeeId].present += 1;
    }
  });

  // Build category counters
  const categories = {
    excellent: 0, // 95%+
    good: 0,      // 85–94%
    average: 0,   // 75–84%
    poor: 0       // <75%
  };

  // Compute attendance percentage & categorize
  Object.values(employeeMap).forEach((emp) => {
    const percentage =
      emp.working > 0 ? Math.round((emp.present / emp.working) * 100) : 0;

    if (percentage >= 95) categories.excellent++;
    else if (percentage >= 85) categories.good++;
    else if (percentage >= 75) categories.average++;
    else categories.poor++;
  });

  const totalEmployees = Object.keys(employeeMap).length;

  const response = [
    {
      category: "Excellent",
      range: "95%+",
      employees: categories.excellent,
      percentage:
        totalEmployees > 0
          ? Math.round((categories.excellent / totalEmployees) * 100)
          : 0,
    },
    {
      category: "Good",
      range: "85-94%",
      employees: categories.good,
      percentage:
        totalEmployees > 0
          ? Math.round((categories.good / totalEmployees) * 100)
          : 0,
    },
    {
      category: "Average",
      range: "75-84%",
      employees: categories.average,
      percentage:
        totalEmployees > 0
          ? Math.round((categories.average / totalEmployees) * 100)
          : 0,
    },
    {
      category: "Poor",
      range: "<75%",
      employees: categories.poor,
      percentage:
        totalEmployees > 0
          ? Math.round((categories.poor / totalEmployees) * 100)
          : 0,
    },
  ];

  // Needs Attention (<85% = average + poor)
  const needsAttention = categories.average + categories.poor;

  response.push({
    category: "Needs Attention",
    range: "<85%",
    employees: needsAttention,
    percentage:
      totalEmployees > 0
        ? Math.round((needsAttention / totalEmployees) * 100)
        : 0,
  });

  return response;
}

//attendance analytics



