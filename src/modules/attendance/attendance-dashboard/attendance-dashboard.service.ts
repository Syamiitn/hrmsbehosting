import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, In, Repository } from 'typeorm';
import { AttendanceDay } from '../attendance-day/entities/attendance-day.entity';
import {
  AttendanceCorrection,
  AttendanceCorrectionStage,
  AttendanceCorrectionStatus,
  AttendanceCorrectionType,
} from '../attendance-correction/entities/attendance-correction.entity';
import { EmployeeAttendanceDashboardQueryDto } from './dto/employee-dashboard-query.dto';
import { ManagerAttendanceDashboardQueryDto } from './dto/manager-dashboard-query.dto';
import { HrAttendanceDashboardQueryDto } from './dto/hr-dashboard-query.dto';
import { NotifyAttendanceIssueDto } from './dto/notify-attendance-issue.dto';
import { EmailTriggerDto } from './dto/late-arrivals-email-trigger.dto';
import {
  AttendanceSummary,
  buildAttendanceDistributionForManager,
  buildCalendarEntries,
  buildDailyTrend,
  buildExceptionSummary,
  buildMonthlyAbsenteeismTrend,
  buildMonthlyPresentPercentage,
  calculateAttendancePercentage,
  calculateAverageHours,
  calculatePunctualityPercentage,
  groupRecordsByEmployee,
  summarizeAttendance,
  
} from '../helpers/attendance-metrics.helper';
import { EmployeeJobDetails } from 'src/modules/employee/employee-job-details/entities/employee-job-details.entity';
import { AttendanceNotificationService } from '../helpers/attendance-notification.service';
import {
  AttendanceMetricSnapshot,
  CorrectionSummary,
  DateRange,
  DepartmentSummary,
  EmployeeDashboardResponse,
  HrDashboardResponse,
  ManagerDashboardResponse,
  ShiftSnapshot,
  TeamMemberSnapshot,
} from './interfaces/dashboard.types';
import { MailService } from '../helpers/attendance-email-service';
import { Employee } from 'src/modules/employee/employee/entities/employee.entity';

@Injectable()
export class AttendanceDashboardService {
  constructor(
    @InjectRepository(AttendanceDay)
    private readonly attendanceRepo: Repository<AttendanceDay>,
    private readonly emailService: MailService,
    @InjectRepository(AttendanceCorrection)
    private readonly correctionRepo: Repository<AttendanceCorrection>,
    @InjectRepository(EmployeeJobDetails)
    private readonly jobRepo: Repository<EmployeeJobDetails>,
    private readonly notificationService: AttendanceNotificationService,
     @InjectRepository(Employee)
    private readonly empRepo: Repository<Employee>,
  ) {}

  private async buildAggregateMonthlyManagerAnalytics(
  employeeIds:any,
  startDate: string,
  endDate: string,
  graceMinutes: number,
) {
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
private sumOverallMonthlySummary(records:any) {
  return records.reduce((acc, r) => ({
    presentDays: acc.presentDays + Number(r.presentDays),
    absentDays: acc.absentDays + Number(r.absentDays),
    halfDays: acc.halfDays + Number(r.halfDays),
    lateArrivals: acc.lateArrivals + Number(r.lateArrivals),
  }), { presentDays: 0, absentDays: 0, halfDays: 0, lateArrivals: 0 });
}

  async getEmployeeDashboard(
    query: EmployeeAttendanceDashboardQueryDto,
  ): Promise<EmployeeDashboardResponse> {
    const { startDate, endDate } = this.resolveMonthRange(
      query.year,
      query.month,
    );
    const graceMinutes = query.graceMinutes ?? 0;
    const targetMinutes = (query.targetHoursPerDay ?? 8) * 60;
    //
    console.debug('[Dashboard] Building employee dashboard', {
      employeeId: query.employeeId,
      startDate,
      endDate,
    });

    try {
      const [records, pendingCorrections, recentCorrections, shiftSnapshot] =
        await Promise.all([
          this.fetchAttendanceRecords({
            employeeId: query.employeeId,
            startDate,
            endDate,
          }),
          this.fetchCorrectionsForEmployee(query.employeeId, [
            AttendanceCorrectionStatus.PENDING,
            // AttendanceCorrectionStatus.PENDING_MANAGER,
            // AttendanceCorrectionStatus.PENDING_HR,
          ]),
          this.fetchCorrectionsForEmployee(query.employeeId, [
            AttendanceCorrectionStatus.APPROVED,
            AttendanceCorrectionStatus.REJECTED,
          ]),
          this.fetchShiftSnapshot(query.employeeId),
        ]);

      const summary = summarizeAttendance(records, {
        graceMinutes,
        targetMinutes,
      });
      const metrics = this.toMetricSnapshot(summary);
      const calendar = buildCalendarEntries(records, { graceMinutes });
      const exceptions = buildExceptionSummary(summary);

      return {
        employeeId: query.employeeId,
        period: { startDate, endDate },
        summary,
        metrics,
        calendar,
        exceptions,
        pendingCorrections: pendingCorrections.map((correction) =>
          this.toCorrectionSummary(correction),
        ),
        recentCorrections: recentCorrections
          .sort(
            (a, b) =>
              (b.updatedAt?.getTime() ?? 0) - (a.updatedAt?.getTime() ?? 0),
          )
          .slice(0, 5)
          .map((correction) => this.toCorrectionSummary(correction)),
        shiftSnapshot,
      };
    } catch (error) {
      console.error('[Dashboard] fetchAttendanceRecords failed', error);
      throw new InternalServerErrorException(
        'Failed to build employee attendance dashboard',
      );
    }
  }

  async getManagerDashboard(
    query: ManagerAttendanceDashboardQueryDto,
  ): Promise<ManagerDashboardResponse> {
    const { startDate, endDate } = this.resolveMonthRange(
      query.year,
      query.month,
    );
    const graceMinutes = query.graceMinutes ?? 5;
    const targetMinutes = (query.targetHoursPerDay ?? 8) * 60;

    // try {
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
          pendingApprovals:0,
          metrics: {
            attendancePercent: 0,
            punctualityPercent: 0,
            averageHoursPerDay: 0,
          },
          teamMembers: [],
          highPriority: { lateComers: [], frequentLeaveTakers: [] },
          pendingCorrections: [],
          trend: [],
          monthlyTrend:[],
          attendanceDistribution:[],
          departmentWiseAttendance:[],
          analytics:{}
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
            status: AttendanceCorrectionStatus.PENDING,
            isManagerApproval: true,
            managerApproverId: query.managerId,
          },
          order: { createdAt: 'ASC' },
        }),
      ]);

      const groupedRecords = groupRecordsByEmployee(records);
      const teamMembers = teamJobs.map((job) =>
        this.buildTeamSnapshot(
          job,
          groupedRecords[job.employeeId] ?? [],
          graceMinutes,
          targetMinutes,
        ),
      );

      const aggregatedSummary = teamMembers.reduce<AttendanceSummary>(
        (acc, member) => this.mergeSummaries(acc, member.summary),
        this.emptySummary(),
      );

      const metrics = this.toMetricSnapshot(aggregatedSummary);
      const lateThreshold = query.lateThresholdPercent ?? 15;
      const lateComers = teamMembers
        .filter(
          (member) =>
            member.summary.workingDays > 0 &&
            (member.summary.lateCount / member.summary.workingDays) * 100 >=
              lateThreshold,
        )
        .sort(
          (a, b) =>
            b.summary.lateCount / Math.max(b.summary.workingDays, 1) -
            a.summary.lateCount / Math.max(a.summary.workingDays, 1),
        )
        .slice(0, 5);

      const frequentLeaveTakers = teamMembers
        .filter((member) => member.summary.leaveDays >= 2)
        .sort((a, b) => b.summary.leaveDays - a.summary.leaveDays)
        .slice(0, 5);

      const trend = buildDailyTrend(records, startDate, endDate, graceMinutes);
      const correctionSummaries = pendingCorrections.map((correction) =>
        this.toCorrectionSummary(
          correction,
          this.resolveEmployeeName(correction.employeeId, teamMembers),
        ),
      );
     const year = query.year ? Number(query.year) : new Date().getFullYear();
     const startYear = new Date(year, 0, 1, 0, 0, 0, 0);
     const endYear = new Date(year, 11, 31, 23, 59, 59, 999);
      const where: any = { date: Between(startYear, endYear) };


     const yearRecords = await this.attendanceRepo.find({
  where,
  order: { date: 'ASC' },
});


      const monthlyTrend = buildMonthlyPresentPercentage(yearRecords, year);

      const attendanceDistribution=buildAttendanceDistributionForManager(records)
      // const departmentWiseAttendance=calculateDepartmentWiseAttendance(teamMembers)
      const departmentWiseAttendance=this.aggregateByDepartment(teamMembers);
      const monthlyAggregate = await this.buildAggregateMonthlyManagerAnalytics(
  employeeIds,
  startDate,
  endDate,
  graceMinutes,
);
const analytics=this.sumOverallMonthlySummary(monthlyAggregate)
const pendingApprovals=pendingCorrections.length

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
    // } catch (error) {
    //   throw new InternalServerErrorException(
    //     'Failed to build manager attendance dashboard',
    //   );
    // }
  }

  async getHrAnalytics(
    query: HrAttendanceDashboardQueryDto,
  ): Promise<HrDashboardResponse> {
    const { startDate, endDate } = this.resolveDateRange(
      query.startDate,
      query.endDate,
    );

    try {
      const jobFilter: any = { isActive: true };
      if (query.departmentIds?.length) {
        jobFilter.departmentId = In(query.departmentIds);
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
            status: AttendanceCorrectionStatus.PENDING,
            isManagerApproval: false,
            hrApproverId:query.hrUserId
          },
          order: { createdAt: 'ASC' },
        }),
      ]);

      const groupedRecords = groupRecordsByEmployee(records);
      const snapshots = employees.map((job) =>
        this.buildTeamSnapshot(
          job,
          groupedRecords[job.employeeId] ?? [],
          0,
          8 * 60,
        ),
      );

      const departmentAggregate = this.aggregateByDepartment(snapshots);
      const frequentLateComers = snapshots
        .filter((snap) => snap.summary.lateCount >= 3)
        .sort((a, b) => b.summary.lateCount - a.summary.lateCount)
        .slice(0, 10);

      const frequentLeaveTakers = snapshots
        .filter((snap) => snap.summary.leaveDays >= 3)
        .sort((a, b) => b.summary.leaveDays - a.summary.leaveDays)
        .slice(0, 10);

      const absenteeismTrend = buildMonthlyAbsenteeismTrend(records);
      const pendingCorrections = pendingHrCorrections.map((correction) =>
        this.toCorrectionSummary(
          correction,
          this.resolveEmployeeName(correction.employeeId, snapshots),
        ),
      );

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
    } catch (error) {
      throw new InternalServerErrorException(
        'Failed to build HR attendance analytics',
      );
    }
  }

  async triggerAttendanceNotification(
    dto: NotifyAttendanceIssueDto,
  ): Promise<{ success: boolean }> {
    try {
      await this.notificationService.dispatch({
        employeeId: dto.employeeId,
        actorId: dto.actorId,
        type: dto.type,
        channel: dto.channel,
        message: dto.message,
      });
      return { success: true };
    } catch (error) {
      throw new InternalServerErrorException('Failed to trigger notification');
    }
  }

  //send email notification

  async triggerLateComersEmail(
  dto: EmailTriggerDto,
): Promise<{ ok: boolean; message: any }> {
  const employee = await this.empRepo.findOne({
    where: { id: dto.employeeId, isActive: true },
  });

  if (!employee) {
    throw new InternalServerErrorException('Employee not found');
  }

  const activeJob =
    employee.jobDetails?.find((j) => j.isActive) ??
    employee.jobDetails?.[0];

  const email = activeJob?.workEmail;

  if (!email) {
    throw new InternalServerErrorException('Employee email not found');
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

  private async fetchAttendanceRecords(params: {
    employeeId?: string;
    employeeIds?: string[];
    startDate: string;
    endDate: string;
  }): Promise<AttendanceDay[]> {
    const where: any = { date: Between(params.startDate, params.endDate) };
    if (params.employeeId) {
      where.employeeId = params.employeeId;
    }
    if (params.employeeIds?.length) {
      where.employeeId = In(params.employeeIds);
    }
    return this.attendanceRepo.find({
      where,
      order: { date: 'ASC' },
    });
  }

  private async fetchCorrectionsForEmployee(
    employeeId: string,
    statuses: AttendanceCorrectionStatus[],
  ): Promise<AttendanceCorrection[]> {
    return this.correctionRepo.find({
      where: {
        employeeId,
        status: In(statuses),
      },
      order: { createdAt: 'DESC' },
    });
  }

  private async fetchShiftSnapshot(
    employeeId: string,
  ): Promise<ShiftSnapshot | null> {
    const base = { employee: { id: employeeId }, isActive: true };
    const option: any = {
      where: base,
      order: { effectiveFrom: 'DESC' },
    };
    const job = await this.jobRepo.findOne(option);
    if (!job) return null;

    const timings = job.workTimings ?? {};
    return {
      shift: job.shift ?? null,
      scheduledStart: timings.start ?? null,
      scheduledEnd: timings.end ?? null,
      workLocation: job.workLocation ?? null,
      workMode: job.workMode ?? null,
    };
  }

  private resolveMonthRange(
    year = this.now().getUTCFullYear(),
    month = this.now().getUTCMonth() + 1,
  ): DateRange {
    const start = new Date(Date.UTC(year, month - 1, 1));
    const end = new Date(Date.UTC(year, month, 0));
    return {
      startDate: this.formatDate(start),
      endDate: this.formatDate(end),
    };
  }

  private resolveDateRange(start?: string, end?: string): DateRange {
    if (start && end) {
      return { startDate: start, endDate: end };
    }
    const range = this.resolveMonthRange();
    return {
      startDate: start ?? range.startDate,
      endDate: end ?? range.endDate,
    };
  }

  private formatDate(date: Date): string {
    return date.toISOString().slice(0, 10);
  }

  private now(): Date {
    return new Date();
  }

  private selectLatestJobPerEmployee(
    jobs: EmployeeJobDetails[],
  ): EmployeeJobDetails[] {
    const map = new Map<string, EmployeeJobDetails>();
    jobs.forEach((job) => {
      if (!job.employeeId) return;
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

  private buildTeamSnapshot(
    job: EmployeeJobDetails,
    records: AttendanceDay[],
    graceMinutes: number,
    targetMinutes: number,
  ): TeamMemberSnapshot {
    const summary = summarizeAttendance(records, {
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

  private mergeSummaries(
    baseline: AttendanceSummary,
    incremental: AttendanceSummary,
  ): AttendanceSummary {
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
      missingClockIn: baseline.missingClockIn.concat(
        incremental.missingClockIn,
      ),
      missingClockOut: baseline.missingClockOut.concat(
        incremental.missingClockOut,
      ),
      shortWorkingHours: baseline.shortWorkingHours.concat(
        incremental.shortWorkingHours,
      ),
      lateLoginsAdjusted:
        baseline.lateLoginsAdjusted + incremental.lateLoginsAdjusted,
      earlyDeparturesAdjusted:
        baseline.earlyDeparturesAdjusted + incremental.earlyDeparturesAdjusted,
    };
  }

  private emptySummary(): AttendanceSummary {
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

  private toMetricSnapshot(
    summary: AttendanceSummary,
  ): AttendanceMetricSnapshot {
    return {
      attendancePercent: calculateAttendancePercentage(summary),
      punctualityPercent: calculatePunctualityPercentage(summary),
      averageHoursPerDay: calculateAverageHours(summary),
    };
  }

  private aggregateByDepartment(
    snapshots: TeamMemberSnapshot[],
  ): DepartmentSummary[] {
    const map = new Map<string, DepartmentSummary>();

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
      const bucket = map.get(key)!;
      bucket.headCount += 1;
      bucket.attendancePercent += snapshot.metrics.attendancePercent;
      bucket.lateRatePercent += snapshot.summary.lateCount;
      bucket.leaveDays += snapshot.summary.leaveDays;
      bucket.absentDays += snapshot.summary.absentDays;
      bucket.presentDays += snapshot.summary.presentDays;
    });

    return Array.from(map.values()).map((bucket) => ({
      ...bucket,
      attendancePercent:
        bucket.headCount > 0
          ? Math.round((bucket.attendancePercent / bucket.headCount) * 10) / 10
          : 0,
      lateRatePercent:
        bucket.headCount > 0
          ? Math.round((bucket.lateRatePercent / bucket.headCount) * 10) / 10
          : 0,
    }));
  }

  private resolveEmployeeName(
    employeeId: string,
    snapshots: TeamMemberSnapshot[],
  ): string | null {
    const snapshot = snapshots.find((snap) => snap.employeeId === employeeId);
    return snapshot?.employeeName ?? null;
  }

  private async countCorrectionsByStatus(): Promise<Record<string, number>> {
    const statuses: AttendanceCorrectionStatus[] = [
      // AttendanceCorrectionStatus.PENDING_MANAGER,
      // AttendanceCorrectionStatus.PENDING_HR,
      AttendanceCorrectionStatus.PENDING,
      AttendanceCorrectionStatus.APPROVED,
      AttendanceCorrectionStatus.REJECTED,
      AttendanceCorrectionStatus.CANCELLED,
    ];
    const counts = await Promise.all(
      statuses.map(async (status) => {
        const total = await this.correctionRepo.count({ where: { status } });
        return [status, total] as [AttendanceCorrectionStatus, number];
      }),
    );
    return counts.reduce<Record<string, number>>((acc, [status, count]) => {
      acc[status] = count;
      return acc;
    }, {});
  }

  private getEmployeeName(job: EmployeeJobDetails): string {
    const personal = job.employee?.personalDetails;
    if (personal?.displayName) return personal.displayName;
    const parts = [personal?.firstName, personal?.lastName].filter(Boolean);
    if (parts.length) return parts.join(' ');
    return job.employee?.employeeCode ?? 'Employee';
  }

  private toCorrectionSummary(
    correction: AttendanceCorrection,
    employeeName?: string | null,
  ): CorrectionSummary {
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
}
