"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AttendanceDashboardService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const attendance_day_entity_1 = require("../attendance-day/entities/attendance-day.entity");
const attendance_correction_entity_1 = require("../attendance-correction/entities/attendance-correction.entity");
const attendance_metrics_helper_1 = require("../helpers/attendance-metrics.helper");
const employee_job_details_entity_1 = require("../../employee/employee-job-details/entities/employee-job-details.entity");
const attendance_notification_service_1 = require("../helpers/attendance-notification.service");
const attendance_email_service_1 = require("../helpers/attendance-email-service");
const employee_entity_1 = require("../../employee/employee/entities/employee.entity");
let AttendanceDashboardService = class AttendanceDashboardService {
    attendanceRepo;
    emailService;
    correctionRepo;
    jobRepo;
    notificationService;
    empRepo;
    constructor(attendanceRepo, emailService, correctionRepo, jobRepo, notificationService, empRepo) {
        this.attendanceRepo = attendanceRepo;
        this.emailService = emailService;
        this.correctionRepo = correctionRepo;
        this.jobRepo = jobRepo;
        this.notificationService = notificationService;
        this.empRepo = empRepo;
    }
    async buildAggregateMonthlyManagerAnalytics(employeeIds, startDate, endDate, graceMinutes) {
        return this.attendanceRepo
            .createQueryBuilder("a")
            .select("a.employeeId", "employeeId")
            .addSelect(`
        SUM(CASE WHEN a.status = 'PRESENT' THEN 1 ELSE 0 END)
      `, "presentDays")
            .addSelect(`
        SUM(CASE WHEN a.status = 'ABSENT' THEN 1 ELSE 0 END)
      `, "absentDays")
            .addSelect(`
        SUM(CASE WHEN a.status = 'HALF_DAY' THEN 1 ELSE 0 END)
      `, "halfDays")
            .addSelect(`
        SUM(CASE WHEN a.lateMinutes > ${graceMinutes} THEN 1 ELSE 0 END)
      `, "lateArrivals")
            .where("a.employeeId IN (:...ids)", { ids: employeeIds })
            .andWhere("a.date BETWEEN :start AND :end", { start: startDate, end: endDate })
            .groupBy("a.employeeId")
            .getRawMany();
    }
    sumOverallMonthlySummary(records) {
        return records.reduce((acc, r) => ({
            presentDays: acc.presentDays + Number(r.presentDays),
            absentDays: acc.absentDays + Number(r.absentDays),
            halfDays: acc.halfDays + Number(r.halfDays),
            lateArrivals: acc.lateArrivals + Number(r.lateArrivals),
        }), { presentDays: 0, absentDays: 0, halfDays: 0, lateArrivals: 0 });
    }
    async getEmployeeDashboard(query) {
        const { startDate, endDate } = this.resolveMonthRange(query.year, query.month);
        const graceMinutes = query.graceMinutes ?? 0;
        const targetMinutes = (query.targetHoursPerDay ?? 8) * 60;
        console.debug('[Dashboard] Building employee dashboard', {
            employeeId: query.employeeId,
            startDate,
            endDate,
        });
        try {
            const [records, pendingCorrections, recentCorrections, shiftSnapshot] = await Promise.all([
                this.fetchAttendanceRecords({
                    employeeId: query.employeeId,
                    startDate,
                    endDate,
                }),
                this.fetchCorrectionsForEmployee(query.employeeId, [
                    attendance_correction_entity_1.AttendanceCorrectionStatus.PENDING,
                ]),
                this.fetchCorrectionsForEmployee(query.employeeId, [
                    attendance_correction_entity_1.AttendanceCorrectionStatus.APPROVED,
                    attendance_correction_entity_1.AttendanceCorrectionStatus.REJECTED,
                ]),
                this.fetchShiftSnapshot(query.employeeId),
            ]);
            const summary = (0, attendance_metrics_helper_1.summarizeAttendance)(records, {
                graceMinutes,
                targetMinutes,
            });
            const metrics = this.toMetricSnapshot(summary);
            const calendar = (0, attendance_metrics_helper_1.buildCalendarEntries)(records, { graceMinutes });
            const exceptions = (0, attendance_metrics_helper_1.buildExceptionSummary)(summary);
            return {
                employeeId: query.employeeId,
                period: { startDate, endDate },
                summary,
                metrics,
                calendar,
                exceptions,
                pendingCorrections: pendingCorrections.map((correction) => this.toCorrectionSummary(correction)),
                recentCorrections: recentCorrections
                    .sort((a, b) => (b.updatedAt?.getTime() ?? 0) - (a.updatedAt?.getTime() ?? 0))
                    .slice(0, 5)
                    .map((correction) => this.toCorrectionSummary(correction)),
                shiftSnapshot,
            };
        }
        catch (error) {
            console.error('[Dashboard] fetchAttendanceRecords failed', error);
            throw new common_1.InternalServerErrorException('Failed to build employee attendance dashboard');
        }
    }
    async getManagerDashboard(query) {
        const { startDate, endDate } = this.resolveMonthRange(query.year, query.month);
        const graceMinutes = query.graceMinutes ?? 5;
        const targetMinutes = (query.targetHoursPerDay ?? 8) * 60;
        const rawTeamJobs = await this.jobRepo.find({
            where: { managerId: query.managerId, isActive: true },
            relations: ['employee', 'employee.personalDetails'],
        });
        const teamJobs = this.selectLatestJobPerEmployee(rawTeamJobs);
        const employeeIds = teamJobs.map((job) => job.employeeId).filter(Boolean);
        if (!employeeIds.length) {
            return {
                managerId: query.managerId,
                period: { startDate, endDate },
                teamSize: 0,
                pendingApprovals: 0,
                metrics: {
                    attendancePercent: 0,
                    punctualityPercent: 0,
                    averageHoursPerDay: 0,
                },
                teamMembers: [],
                highPriority: { lateComers: [], frequentLeaveTakers: [] },
                pendingCorrections: [],
                trend: [],
                monthlyTrend: [],
                attendanceDistribution: [],
                departmentWiseAttendance: [],
                analytics: {}
            };
        }
        const [records, pendingCorrections] = await Promise.all([
            this.fetchAttendanceRecords({
                employeeIds,
                startDate,
                endDate,
            }),
            this.correctionRepo.find({
                where: {
                    status: attendance_correction_entity_1.AttendanceCorrectionStatus.PENDING,
                    isManagerApproval: true,
                    managerApproverId: query.managerId,
                },
                order: { createdAt: 'ASC' },
            }),
        ]);
        const groupedRecords = (0, attendance_metrics_helper_1.groupRecordsByEmployee)(records);
        const teamMembers = teamJobs.map((job) => this.buildTeamSnapshot(job, groupedRecords[job.employeeId] ?? [], graceMinutes, targetMinutes));
        const aggregatedSummary = teamMembers.reduce((acc, member) => this.mergeSummaries(acc, member.summary), this.emptySummary());
        const metrics = this.toMetricSnapshot(aggregatedSummary);
        const lateThreshold = query.lateThresholdPercent ?? 15;
        const lateComers = teamMembers
            .filter((member) => member.summary.workingDays > 0 &&
            (member.summary.lateCount / member.summary.workingDays) * 100 >=
                lateThreshold)
            .sort((a, b) => b.summary.lateCount / Math.max(b.summary.workingDays, 1) -
            a.summary.lateCount / Math.max(a.summary.workingDays, 1))
            .slice(0, 5);
        const frequentLeaveTakers = teamMembers
            .filter((member) => member.summary.leaveDays >= 2)
            .sort((a, b) => b.summary.leaveDays - a.summary.leaveDays)
            .slice(0, 5);
        const trend = (0, attendance_metrics_helper_1.buildDailyTrend)(records, startDate, endDate, graceMinutes);
        const correctionSummaries = pendingCorrections.map((correction) => this.toCorrectionSummary(correction, this.resolveEmployeeName(correction.employeeId, teamMembers)));
        const year = query.year ? Number(query.year) : new Date().getFullYear();
        const startYear = new Date(year, 0, 1, 0, 0, 0, 0);
        const endYear = new Date(year, 11, 31, 23, 59, 59, 999);
        const where = { date: (0, typeorm_2.Between)(startYear, endYear) };
        const yearRecords = await this.attendanceRepo.find({
            where,
            order: { date: 'ASC' },
        });
        const monthlyTrend = (0, attendance_metrics_helper_1.buildMonthlyPresentPercentage)(yearRecords, year);
        const attendanceDistribution = (0, attendance_metrics_helper_1.buildAttendanceDistributionForManager)(records);
        const departmentWiseAttendance = this.aggregateByDepartment(teamMembers);
        const monthlyAggregate = await this.buildAggregateMonthlyManagerAnalytics(employeeIds, startDate, endDate, graceMinutes);
        const analytics = this.sumOverallMonthlySummary(monthlyAggregate);
        const pendingApprovals = pendingCorrections.length;
        return {
            managerId: query.managerId,
            period: { startDate, endDate },
            teamSize: employeeIds.length,
            metrics,
            teamMembers,
            highPriority: { lateComers, frequentLeaveTakers },
            pendingCorrections: correctionSummaries,
            trend,
            monthlyTrend,
            attendanceDistribution,
            departmentWiseAttendance,
            analytics,
            pendingApprovals
        };
    }
    async getHrAnalytics(query) {
        const { startDate, endDate } = this.resolveDateRange(query.startDate, query.endDate);
        try {
            const jobFilter = { isActive: true };
            if (query.departmentIds?.length) {
                jobFilter.departmentId = (0, typeorm_2.In)(query.departmentIds);
            }
            const jobs = await this.jobRepo.find({
                where: jobFilter,
                relations: ['employee', 'employee.personalDetails'],
            });
            const employees = this.selectLatestJobPerEmployee(jobs);
            const employeeIds = employees
                .map((job) => job.employeeId)
                .filter(Boolean);
            if (!employeeIds.length) {
                return {
                    period: { startDate, endDate },
                    departmentSummary: [],
                    absenteeismTrend: [],
                    frequentLateComers: [],
                    frequentLeaveTakers: [],
                    pendingCorrections: [],
                    correctionStats: {},
                };
            }
            const [records, pendingHrCorrections] = await Promise.all([
                this.fetchAttendanceRecords({
                    employeeIds,
                    startDate,
                    endDate,
                }),
                this.correctionRepo.find({
                    where: {
                        status: attendance_correction_entity_1.AttendanceCorrectionStatus.PENDING,
                        isManagerApproval: false,
                        hrApproverId: query.hrUserId
                    },
                    order: { createdAt: 'ASC' },
                }),
            ]);
            const groupedRecords = (0, attendance_metrics_helper_1.groupRecordsByEmployee)(records);
            const snapshots = employees.map((job) => this.buildTeamSnapshot(job, groupedRecords[job.employeeId] ?? [], 0, 8 * 60));
            const departmentAggregate = this.aggregateByDepartment(snapshots);
            const frequentLateComers = snapshots
                .filter((snap) => snap.summary.lateCount >= 3)
                .sort((a, b) => b.summary.lateCount - a.summary.lateCount)
                .slice(0, 10);
            const frequentLeaveTakers = snapshots
                .filter((snap) => snap.summary.leaveDays >= 3)
                .sort((a, b) => b.summary.leaveDays - a.summary.leaveDays)
                .slice(0, 10);
            const absenteeismTrend = (0, attendance_metrics_helper_1.buildMonthlyAbsenteeismTrend)(records);
            const pendingCorrections = pendingHrCorrections.map((correction) => this.toCorrectionSummary(correction, this.resolveEmployeeName(correction.employeeId, snapshots)));
            const correctionStats = await this.countCorrectionsByStatus();
            return {
                period: { startDate, endDate },
                departmentSummary: departmentAggregate,
                absenteeismTrend,
                frequentLateComers,
                frequentLeaveTakers,
                pendingCorrections,
                correctionStats,
            };
        }
        catch (error) {
            throw new common_1.InternalServerErrorException('Failed to build HR attendance analytics');
        }
    }
    async triggerAttendanceNotification(dto) {
        try {
            await this.notificationService.dispatch({
                employeeId: dto.employeeId,
                actorId: dto.actorId,
                type: dto.type,
                channel: dto.channel,
                message: dto.message,
            });
            return { success: true };
        }
        catch (error) {
            throw new common_1.InternalServerErrorException('Failed to trigger notification');
        }
    }
    async triggerLateComersEmail(dto) {
        const employee = await this.empRepo.findOne({
            where: { id: dto.employeeId, isActive: true },
        });
        if (!employee) {
            throw new common_1.InternalServerErrorException('Employee not found');
        }
        const activeJob = employee.jobDetails?.find((j) => j.isActive) ??
            employee.jobDetails?.[0];
        const email = activeJob?.workEmail;
        if (!email) {
            throw new common_1.InternalServerErrorException('Employee email not found');
        }
        await this.emailService.sendLateArrivalNotice({
            employeeId: employee.employeeCode,
            employeeName: dto.employeeName ?? 'Employee',
            employeeEmail: email,
            departmentId: dto.departmentId,
            departmentName: activeJob.department ?? undefined,
            lateCount: dto.lateCount ?? 0,
        });
        return {
            ok: true,
            message: 'Send notice successfully',
        };
    }
    async fetchAttendanceRecords(params) {
        const where = { date: (0, typeorm_2.Between)(params.startDate, params.endDate) };
        if (params.employeeId) {
            where.employeeId = params.employeeId;
        }
        if (params.employeeIds?.length) {
            where.employeeId = (0, typeorm_2.In)(params.employeeIds);
        }
        return this.attendanceRepo.find({
            where,
            order: { date: 'ASC' },
        });
    }
    async fetchCorrectionsForEmployee(employeeId, statuses) {
        return this.correctionRepo.find({
            where: {
                employeeId,
                status: (0, typeorm_2.In)(statuses),
            },
            order: { createdAt: 'DESC' },
        });
    }
    async fetchShiftSnapshot(employeeId) {
        const base = { employee: { id: employeeId }, isActive: true };
        const option = {
            where: base,
            order: { effectiveFrom: 'DESC' },
        };
        const job = await this.jobRepo.findOne(option);
        if (!job)
            return null;
        const timings = job.workTimings ?? {};
        return {
            shift: job.shift ?? null,
            scheduledStart: timings.start ?? null,
            scheduledEnd: timings.end ?? null,
            workLocation: job.workLocation ?? null,
            workMode: job.workMode ?? null,
        };
    }
    resolveMonthRange(year = this.now().getUTCFullYear(), month = this.now().getUTCMonth() + 1) {
        const start = new Date(Date.UTC(year, month - 1, 1));
        const end = new Date(Date.UTC(year, month, 0));
        return {
            startDate: this.formatDate(start),
            endDate: this.formatDate(end),
        };
    }
    resolveDateRange(start, end) {
        if (start && end) {
            return { startDate: start, endDate: end };
        }
        const range = this.resolveMonthRange();
        return {
            startDate: start ?? range.startDate,
            endDate: end ?? range.endDate,
        };
    }
    formatDate(date) {
        return date.toISOString().slice(0, 10);
    }
    now() {
        return new Date();
    }
    selectLatestJobPerEmployee(jobs) {
        const map = new Map();
        jobs.forEach((job) => {
            if (!job.employeeId)
                return;
            const existing = map.get(job.employeeId);
            if (!existing) {
                map.set(job.employeeId, job);
                return;
            }
            const existingDate = existing.effectiveFrom
                ? new Date(existing.effectiveFrom).getTime()
                : 0;
            const currentDate = job.effectiveFrom
                ? new Date(job.effectiveFrom).getTime()
                : 0;
            if (currentDate >= existingDate) {
                map.set(job.employeeId, job);
            }
        });
        return Array.from(map.values());
    }
    buildTeamSnapshot(job, records, graceMinutes, targetMinutes) {
        const summary = (0, attendance_metrics_helper_1.summarizeAttendance)(records, {
            graceMinutes,
            targetMinutes,
        });
        return {
            employeeId: job.employeeId,
            employeeName: this.getEmployeeName(job),
            department: job.department ?? null,
            departmentId: job.departmentId ?? null,
            workLocation: job.workLocation ?? null,
            summary,
            metrics: this.toMetricSnapshot(summary),
        };
    }
    mergeSummaries(baseline, incremental) {
        return {
            presentDays: baseline.presentDays + incremental.presentDays,
            workingDays: baseline.workingDays + incremental.workingDays,
            absentDays: baseline.absentDays + incremental.absentDays,
            halfDayCount: baseline.halfDayCount + incremental.halfDayCount,
            lateCount: baseline.lateCount + incremental.lateCount,
            leaveDays: baseline.leaveDays + incremental.leaveDays,
            wfhDays: baseline.wfhDays + incremental.wfhDays,
            totalHours: baseline.totalHours + incremental.totalHours,
            onTimeCount: baseline.onTimeCount + incremental.onTimeCount,
            missingClockIn: baseline.missingClockIn.concat(incremental.missingClockIn),
            missingClockOut: baseline.missingClockOut.concat(incremental.missingClockOut),
            shortWorkingHours: baseline.shortWorkingHours.concat(incremental.shortWorkingHours),
            lateLoginsAdjusted: baseline.lateLoginsAdjusted + incremental.lateLoginsAdjusted,
            earlyDeparturesAdjusted: baseline.earlyDeparturesAdjusted + incremental.earlyDeparturesAdjusted,
        };
    }
    emptySummary() {
        return {
            presentDays: 0,
            workingDays: 0,
            absentDays: 0,
            halfDayCount: 0,
            lateCount: 0,
            leaveDays: 0,
            wfhDays: 0,
            totalHours: 0,
            onTimeCount: 0,
            missingClockIn: [],
            missingClockOut: [],
            shortWorkingHours: [],
            lateLoginsAdjusted: 0,
            earlyDeparturesAdjusted: 0,
        };
    }
    toMetricSnapshot(summary) {
        return {
            attendancePercent: (0, attendance_metrics_helper_1.calculateAttendancePercentage)(summary),
            punctualityPercent: (0, attendance_metrics_helper_1.calculatePunctualityPercentage)(summary),
            averageHoursPerDay: (0, attendance_metrics_helper_1.calculateAverageHours)(summary),
        };
    }
    aggregateByDepartment(snapshots) {
        const map = new Map();
        snapshots.forEach((snapshot) => {
            const key = snapshot.departmentId ?? snapshot.department ?? 'unassigned';
            if (!map.has(key)) {
                map.set(key, {
                    departmentId: snapshot.departmentId ?? null,
                    department: snapshot.department ?? 'Unassigned',
                    headCount: 0,
                    attendancePercent: 0,
                    lateRatePercent: 0,
                    leaveDays: 0,
                    absentDays: 0,
                    presentDays: 0,
                });
            }
            const bucket = map.get(key);
            bucket.headCount += 1;
            bucket.attendancePercent += snapshot.metrics.attendancePercent;
            bucket.lateRatePercent += snapshot.summary.lateCount;
            bucket.leaveDays += snapshot.summary.leaveDays;
            bucket.absentDays += snapshot.summary.absentDays;
            bucket.presentDays += snapshot.summary.presentDays;
        });
        return Array.from(map.values()).map((bucket) => ({
            ...bucket,
            attendancePercent: bucket.headCount > 0
                ? Math.round((bucket.attendancePercent / bucket.headCount) * 10) / 10
                : 0,
            lateRatePercent: bucket.headCount > 0
                ? Math.round((bucket.lateRatePercent / bucket.headCount) * 10) / 10
                : 0,
        }));
    }
    resolveEmployeeName(employeeId, snapshots) {
        const snapshot = snapshots.find((snap) => snap.employeeId === employeeId);
        return snapshot?.employeeName ?? null;
    }
    async countCorrectionsByStatus() {
        const statuses = [
            attendance_correction_entity_1.AttendanceCorrectionStatus.PENDING,
            attendance_correction_entity_1.AttendanceCorrectionStatus.APPROVED,
            attendance_correction_entity_1.AttendanceCorrectionStatus.REJECTED,
            attendance_correction_entity_1.AttendanceCorrectionStatus.CANCELLED,
        ];
        const counts = await Promise.all(statuses.map(async (status) => {
            const total = await this.correctionRepo.count({ where: { status } });
            return [status, total];
        }));
        return counts.reduce((acc, [status, count]) => {
            acc[status] = count;
            return acc;
        }, {});
    }
    getEmployeeName(job) {
        const personal = job.employee?.personalDetails;
        if (personal?.displayName)
            return personal.displayName;
        const parts = [personal?.firstName, personal?.lastName].filter(Boolean);
        if (parts.length)
            return parts.join(' ');
        return job.employee?.employeeCode ?? 'Employee';
    }
    toCorrectionSummary(correction, employeeName) {
        return {
            id: correction.id,
            employeeId: correction.employeeId,
            employeeName: employeeName ?? null,
            date: correction.date,
            type: correction.correctionType,
            status: correction.status,
            stage: correction.currentStage,
            submittedAt: correction.submittedAt ?? null,
        };
    }
};
exports.AttendanceDashboardService = AttendanceDashboardService;
exports.AttendanceDashboardService = AttendanceDashboardService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(attendance_day_entity_1.AttendanceDay)),
    __param(2, (0, typeorm_1.InjectRepository)(attendance_correction_entity_1.AttendanceCorrection)),
    __param(3, (0, typeorm_1.InjectRepository)(employee_job_details_entity_1.EmployeeJobDetails)),
    __param(5, (0, typeorm_1.InjectRepository)(employee_entity_1.Employee)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        attendance_email_service_1.MailService,
        typeorm_2.Repository,
        typeorm_2.Repository,
        attendance_notification_service_1.AttendanceNotificationService,
        typeorm_2.Repository])
], AttendanceDashboardService);
//# sourceMappingURL=attendance-dashboard.service.js.map