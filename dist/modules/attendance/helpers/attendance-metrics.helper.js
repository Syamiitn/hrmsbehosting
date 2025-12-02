"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isPresentStatus = isPresentStatus;
exports.summarizeAttendance = summarizeAttendance;
exports.calculateAttendancePercentage = calculateAttendancePercentage;
exports.calculatePunctualityPercentage = calculatePunctualityPercentage;
exports.calculateAverageHours = calculateAverageHours;
exports.buildExceptionSummary = buildExceptionSummary;
exports.buildCalendarEntries = buildCalendarEntries;
exports.groupRecordsByEmployee = groupRecordsByEmployee;
exports.buildDailyTrend = buildDailyTrend;
exports.buildMonthlyAbsenteeismTrend = buildMonthlyAbsenteeismTrend;
exports.buildMonthlyPresentPercentage = buildMonthlyPresentPercentage;
exports.calculateMetricsUsingShift = calculateMetricsUsingShift;
exports.buildAttendanceDistributionForManager = buildAttendanceDistributionForManager;
const attendance_day_entity_1 = require("../attendance-day/entities/attendance-day.entity");
function isPresentStatus(status) {
    return (status === attendance_day_entity_1.AttendanceStatus.PRESENT ||
        status === attendance_day_entity_1.AttendanceStatus.WFH ||
        status === attendance_day_entity_1.AttendanceStatus.HALF_DAY);
}
function summarizeAttendance(records, config = {}) {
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
    const missingClockIn = [];
    const missingClockOut = [];
    const shortWorkingHours = [];
    records.forEach((record) => {
        if (record.status !== attendance_day_entity_1.AttendanceStatus.HOLIDAY) {
            workingDays += 1;
        }
        if (record.status === attendance_day_entity_1.AttendanceStatus.ABSENT) {
            absentDays += 1;
        }
        if (record.status === attendance_day_entity_1.AttendanceStatus.LEAVE) {
            leaveDays += 1;
        }
        if (record.status === attendance_day_entity_1.AttendanceStatus.WFH) {
            wfhDays += 1;
        }
        if (isPresentStatus(record.status)) {
            if (record.status === attendance_day_entity_1.AttendanceStatus.HALF_DAY) {
                presentDays += 0.5;
                halfDayCount += 1;
            }
            else {
                presentDays += 1;
            }
            const workedHours = record.workedMinutes / 60;
            totalHours += workedHours;
            if ((record.lateMinutes ?? 0) <= graceMinutes) {
                onTimeCount += 1;
            }
            else {
                lateCount += 1;
            }
            if (record.workedMinutes < targetMinutes) {
                shortWorkingHours.push(record.date);
            }
        }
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
function calculateAttendancePercentage(summary) {
    if (!summary.workingDays)
        return 0;
    return roundToOneDecimal((summary.presentDays / summary.workingDays) * 100);
}
function calculatePunctualityPercentage(summary) {
    if (!summary.workingDays)
        return 0;
    return roundToOneDecimal((summary.onTimeCount / summary.workingDays) * 100);
}
function calculateAverageHours(summary) {
    if (!summary.presentDays)
        return 0;
    return roundToTwoDecimal(summary.totalHours / summary.presentDays);
}
function buildExceptionSummary(summary) {
    return {
        missingClockIn: summary.missingClockIn,
        missingClockOut: summary.missingClockOut,
        shortWorkingHours: summary.shortWorkingHours,
        lateLoginsAdjusted: summary.lateLoginsAdjusted,
        earlyDeparturesAdjusted: summary.earlyDeparturesAdjusted,
    };
}
function buildCalendarEntries(records, config = {}) {
    const graceMinutes = config.graceMinutes ?? 0;
    return records.map((record) => {
        const workedHours = Math.round((record.workedMinutes / 60) * 100) / 100;
        const color = colorForEntry(record.status, record.lateMinutes ?? 0, graceMinutes);
        const allowCorrection = !record.checkInTime ||
            !record.checkOutTime ||
            record.status === attendance_day_entity_1.AttendanceStatus.ABSENT;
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
function colorForEntry(status, lateMinutes, graceMinutes) {
    if (status === attendance_day_entity_1.AttendanceStatus.ABSENT)
        return 'red';
    if (status === attendance_day_entity_1.AttendanceStatus.HOLIDAY)
        return 'gray';
    if (status === attendance_day_entity_1.AttendanceStatus.LEAVE)
        return 'blue';
    if (status === attendance_day_entity_1.AttendanceStatus.HALF_DAY)
        return 'orange';
    if (lateMinutes > graceMinutes)
        return 'orange';
    return 'green';
}
function groupRecordsByEmployee(records) {
    return records.reduce((acc, record) => {
        if (!acc[record.employeeId]) {
            acc[record.employeeId] = [];
        }
        acc[record.employeeId].push(record);
        return acc;
    }, {});
}
function buildDailyTrend(records, startDate, endDate, graceMinutes = 0) {
    const byDate = records.reduce((acc, record) => {
        if (!acc[record.date]) {
            acc[record.date] = [];
        }
        acc[record.date].push(record);
        return acc;
    }, {});
    const trend = [];
    const cursor = new Date(`${startDate}T00:00:00.000Z`);
    const boundary = new Date(`${endDate}T23:59:59.000Z`);
    while (cursor <= boundary) {
        const key = cursor.toISOString().slice(0, 10);
        const dayRecords = byDate[key] ?? [];
        const present = dayRecords.filter((d) => isPresentStatus(d.status)).length;
        const absent = dayRecords.filter((d) => d.status === attendance_day_entity_1.AttendanceStatus.ABSENT).length;
        const leave = dayRecords.filter((d) => d.status === attendance_day_entity_1.AttendanceStatus.LEAVE).length;
        const late = dayRecords.filter((d) => (d.lateMinutes ?? 0) > graceMinutes && isPresentStatus(d.status)).length;
        trend.push({ date: key, present, absent, leave, late });
        cursor.setUTCDate(cursor.getUTCDate() + 1);
    }
    return trend;
}
function buildMonthlyAbsenteeismTrend(records) {
    const buckets = records.reduce((acc, record) => {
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
        }
        else if (record.status === attendance_day_entity_1.AttendanceStatus.ABSENT) {
            acc[month].absent += 1;
        }
        else if (record.status === attendance_day_entity_1.AttendanceStatus.LEAVE) {
            acc[month].leave += 1;
        }
        return acc;
    }, {});
    return Object.values(buckets).sort((a, b) => a.month.localeCompare(b.month));
}
function roundToOneDecimal(value) {
    return Math.round(value * 10) / 10;
}
function roundToTwoDecimal(value) {
    return Math.round(value * 100) / 100;
}
function toDateTime(time) {
    return new Date(`2000-01-01T${time}:00`);
}
function buildMonthlyPresentPercentage(records, year) {
    const result = [];
    for (let month = 0; month < 12; month++) {
        const monthLabel = new Date(year, month)
            .toLocaleString('en-US', { month: 'short' });
        const monthRecords = records.filter((rec) => {
            const d = new Date(rec.date);
            return d.getUTCFullYear() === year && d.getUTCMonth() === month;
        });
        const workingDays = monthRecords.filter((r) => r.status !== attendance_day_entity_1.AttendanceStatus.HOLIDAY);
        const totalWorkingDays = workingDays.length;
        const present = workingDays.filter((r) => isPresentStatus(r.status)).length;
        const percentage = totalWorkingDays > 0
            ? Math.round((present / totalWorkingDays) * 100)
            : 0;
        result.push({
            month: monthLabel,
            percentage,
        });
    }
    return result;
}
async function calculateMetricsUsingShift(requestedCheckInTime = null, requestedCheckOutTime = null, shift = null, graceMinutes = 0) {
    if (!shift || !shift.start || !shift.end) {
        return {
            workedMinutes: 0,
            lateMinutes: 0,
            earlyLeaveMinutes: 0,
            overtimeMinutes: 0,
        };
    }
    const today = new Date();
    const [sh, sm, ss] = shift.start.split(':').map(Number);
    const [eh, em, es] = shift.end.split(':').map(Number);
    const shiftStartDate = new Date(today);
    shiftStartDate.setHours(sh, sm, ss || 0, 0);
    const shiftEndDate = new Date(today);
    shiftEndDate.setHours(eh, em, es || 0, 0);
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
    if (checkOutDate < checkInDate) {
        checkOutDate.setDate(checkOutDate.getDate() + 1);
    }
    const workedMinutes = Math.max(0, Math.floor((checkOutDate.getTime() - checkInDate.getTime()) / 60000));
    console.log(workedMinutes, checkInDate, checkOutDate);
    const lateMinutes = checkInDate > shiftStartDate
        ? Math.max(0, Math.floor((checkInDate.getTime() - shiftStartDate.getTime()) / 60000) - graceMinutes)
        : 0;
    const earlyLeaveMinutes = checkOutDate < shiftEndDate
        ? Math.floor((shiftEndDate.getTime() - checkOutDate.getTime()) / 60000)
        : 0;
    const overtimeMinutes = checkOutDate > shiftEndDate
        ? Math.floor((checkOutDate.getTime() - shiftEndDate.getTime()) / 60000)
        : 0;
    const totalShiftMinutes = Math.floor((shiftEndDate.getTime() - shiftStartDate.getTime()) / 60000);
    const halfShiftMinutes = totalShiftMinutes / 2;
    let status;
    if (workedMinutes === 0) {
        status = attendance_day_entity_1.AttendanceStatus.ABSENT;
    }
    else if (workedMinutes <= halfShiftMinutes) {
        status = attendance_day_entity_1.AttendanceStatus.HALF_DAY;
    }
    else {
        status = attendance_day_entity_1.AttendanceStatus.PRESENT;
    }
    return { workedMinutes, lateMinutes, earlyLeaveMinutes, overtimeMinutes, status };
}
function buildAttendanceDistributionForManager(records) {
    const employeeMap = {};
    records.forEach((rec) => {
        if (!employeeMap[rec.employeeId]) {
            employeeMap[rec.employeeId] = { present: 0, working: 0 };
        }
        if (rec.status !== attendance_day_entity_1.AttendanceStatus.HOLIDAY) {
            employeeMap[rec.employeeId].working += 1;
        }
        if (rec.status === attendance_day_entity_1.AttendanceStatus.PRESENT) {
            employeeMap[rec.employeeId].present += 1;
        }
    });
    const categories = {
        excellent: 0,
        good: 0,
        average: 0,
        poor: 0
    };
    Object.values(employeeMap).forEach((emp) => {
        const percentage = emp.working > 0 ? Math.round((emp.present / emp.working) * 100) : 0;
        if (percentage >= 95)
            categories.excellent++;
        else if (percentage >= 85)
            categories.good++;
        else if (percentage >= 75)
            categories.average++;
        else
            categories.poor++;
    });
    const totalEmployees = Object.keys(employeeMap).length;
    const response = [
        {
            category: "Excellent",
            range: "95%+",
            employees: categories.excellent,
            percentage: totalEmployees > 0
                ? Math.round((categories.excellent / totalEmployees) * 100)
                : 0,
        },
        {
            category: "Good",
            range: "85-94%",
            employees: categories.good,
            percentage: totalEmployees > 0
                ? Math.round((categories.good / totalEmployees) * 100)
                : 0,
        },
        {
            category: "Average",
            range: "75-84%",
            employees: categories.average,
            percentage: totalEmployees > 0
                ? Math.round((categories.average / totalEmployees) * 100)
                : 0,
        },
        {
            category: "Poor",
            range: "<75%",
            employees: categories.poor,
            percentage: totalEmployees > 0
                ? Math.round((categories.poor / totalEmployees) * 100)
                : 0,
        },
    ];
    const needsAttention = categories.average + categories.poor;
    response.push({
        category: "Needs Attention",
        range: "<85%",
        employees: needsAttention,
        percentage: totalEmployees > 0
            ? Math.round((needsAttention / totalEmployees) * 100)
            : 0,
    });
    return response;
}
//# sourceMappingURL=attendance-metrics.helper.js.map