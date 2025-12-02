import {
  BadRequestException,
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
  Between,
  Like,
  Repository,
  In,
  MoreThanOrEqual,
  LessThanOrEqual,
} from 'typeorm';
import {
  AttendanceDay,
  AttendanceStatus,
} from './entities/attendance-day.entity';
import { CreateAttendanceDayDto } from './dto/create-attendance-day.dto';
import { UpdateAttendanceDayDto } from './dto/update-attendance-day.dto';
import { QueryAttendanceDayDto } from './dto/query-attendance-day.dto';
import { Employee } from 'src/modules/employee/employee/entities/employee.entity';
import {
  LeaveRequest,
  LeaveRequestStatus,
} from 'src/modules/leave/leave-request/entities/leave-request.entity';
import { calculateMetricsUsingShift } from '../helpers/attendance-metrics.helper';
import { AttendanceTimeEntry } from '../attendance-time-entry/entities/attendance-time-entry.entity';
import { raw } from 'mysql2';

@Injectable()
export class AttendanceDayService {
  constructor(
    @InjectRepository(AttendanceDay)
    private readonly repo: Repository<AttendanceDay>,
    @InjectRepository(LeaveRequest)
    private readonly leaveRepo: Repository<LeaveRequest>,
    @InjectRepository(Employee)
    private readonly employeeRepo: Repository<Employee>,
    @InjectRepository(AttendanceTimeEntry)
    private readonly timeEntryRepo: Repository<AttendanceTimeEntry>,
  ) {}

  private isDuplicateError(err: any): boolean {
    return err?.code === 'ER_DUP_ENTRY' || err?.code === '23505';
  }

  private toDate(value?: string | Date | null): Date | null {
    if (!value) return null;
    return value instanceof Date ? value : new Date(value);
  }

  private parseTime(t?: string | null): { h: number; m: number } | null {
    if (!t) return null;
    const m = /^([0-1]\d|2[0-3]):([0-5]\d)(?::([0-5]\d))?$/.exec(t);
    if (!m)
      throw new BadRequestException('Invalid time format, expected HH:MM[:SS]');
    return { h: parseInt(m[1], 10), m: parseInt(m[2], 10) };
  }

  private minutesBetween(
    checkIn?: string | null,
    checkOut?: string | null,
  ): number | null {
    const a = this.parseTime(checkIn);
    const b = this.parseTime(checkOut);
    if (!a || !b) return null;
    const start = a.h * 60 + a.m;
    const end = b.h * 60 + b.m;
    if (end < start)
      throw new BadRequestException(
        'checkOutTime cannot be before checkInTime',
      );
    return end - start;
  }

  private async ensureUnique(
    employeeId: string,
    date: string,
    excludeId?: string,
  ) {
    const existing = await this.repo.findOne({ where: { employeeId, date } });
    if (existing && existing.id !== excludeId) {
      throw new ConflictException(
        'Attendance already recorded for this employee and date',
      );
    }
  }

  private normalizeStatus(status?: AttendanceStatus): AttendanceStatus {
    return status ?? AttendanceStatus.PRESENT;
  }

  async create(dto: CreateAttendanceDayDto): Promise<any> {
    try {
      // Validate date
      const d = this.toDate(dto.date);
      if (!d || isNaN(d.getTime()))
        throw new BadRequestException('Invalid date');

      await this.ensureUnique(dto.employeeId, dto.date);

      const status = this.normalizeStatus(dto.status);

      let workedMinutes = dto.workedMinutes ?? 0;
      const computed = this.minutesBetween(
        dto.checkInTime ?? null,
        dto.checkOutTime ?? null,
      );
      if (computed !== null) workedMinutes = computed;
      if (workedMinutes < 0)
        throw new BadRequestException('workedMinutes cannot be negative');

      const entity = this.repo.create({
        ...dto,
        status,
        workedMinutes,
      } as any);
      return await this.repo.save(entity);
    } catch (err: any) {
      console.log(err);
      if (
        err instanceof BadRequestException ||
        err instanceof ConflictException
      )
        throw err;
      if (this.isDuplicateError(err))
        throw new ConflictException('Duplicate attendance detected');
      throw new InternalServerErrorException('Failed to create attendance');
    }
  }

  async findAll(
    query: QueryAttendanceDayDto = {} as QueryAttendanceDayDto,
  ): Promise<AttendanceDay[]> {
    try {
      const qb = this.repo
        .createQueryBuilder('attendance')
        .leftJoinAndSelect('attendance.employee', 'employee')
        .leftJoinAndSelect('employee.personalDetails', 'personalDetails')
        .leftJoinAndSelect('employee.jobDetails', 'jobDetails');

      // employeeId
      if (query.employeeId) {
        qb.andWhere('attendance.employeeId = :employeeId', {
          employeeId: query.employeeId,
        });
      }

      // status
      if (query.status) {
        qb.andWhere('attendance.status = :status', {
          status: query.status,
        });
      }

      // HR
      if (query.hrId) {
        qb.andWhere('jobDetails.hrId = :hrId', { hrId: query.hrId });
      }

      // Manager
      if (query.managerId) {
        qb.andWhere('jobDetails.managerId = :managerId', {
          managerId: query.managerId,
        });
      }

      // Department
      if (query.departmentId) {
        qb.andWhere('jobDetails.departmentId = :departmentId', {
          departmentId: query.departmentId,
        });
      }

      // Search (first/last name)
      if (query.search) {
        const term = `%${query.search}%`;
        qb.andWhere(
          `(personalDetails.firstName LIKE :term
        OR personalDetails.lastName LIKE :term)`,
          { term },
        );
      }

      // isApproved boolean
      if (typeof query.isApproved === 'boolean') {
        qb.andWhere('attendance.isApproved = :isApproved', {
          isApproved: query.isApproved,
        });
      }

      // Date filters (month/year or range)
      if (query.year || query.month) {
        const year = query.year ?? new Date().getFullYear();
        const startMonth = query.month ? query.month - 1 : 0;
        const endMonth = query.month ? query.month : 12;

        const start = new Date(Date.UTC(year, startMonth, 1))
          .toISOString()
          .slice(0, 10);

        const end = new Date(Date.UTC(year, endMonth, 0))
          .toISOString()
          .slice(0, 10);

        qb.andWhere('attendance.date BETWEEN :start AND :end', { start, end });
      }

      if (query.dateFrom || query.dateTo) {
        qb.andWhere('attendance.date BETWEEN :from AND :to', {
          from: query.dateFrom ?? '0001-01-01',
          to: query.dateTo ?? '9999-12-31',
        });
      }

      // ORDER
      const orderBy = query.sortBy ?? 'createdAt';
      const orderDir: 'ASC' | 'DESC' = (query.sortOrder ?? 'DESC') as any;
      qb.orderBy(`attendance.${orderBy}`, orderDir);

      // PAGINATION
      if (query.page && query.limit) {
        qb.skip((query.page - 1) * query.limit);
        qb.take(query.limit);
      }

      // FINAL RESULT
      return await qb.getMany();
    } catch (err) {
      console.log(err);
      throw new InternalServerErrorException('Failed to fetch attendance');
    }
  }

  async findOne(id: string): Promise<AttendanceDay> {
    try {
      const entity = await this.repo.findOne({ where: { id } });
      if (!entity) throw new NotFoundException('Attendance not found');
      return entity;
    } catch (err) {
      if (err instanceof NotFoundException) throw err;
      throw new InternalServerErrorException('Failed to fetch attendance');
    }
  }

  async update(
    id: string,
    dto: UpdateAttendanceDayDto,
  ): Promise<AttendanceDay> {
    try {
      const current = await this.repo.findOne({ where: { id } });
      if (!current) throw new NotFoundException('Attendance not found');

      const employeeId = dto.employeeId ?? current.employeeId;
      const date = dto.date ?? current.date;
      if (dto.employeeId || dto.date) {
        await this.ensureUnique(employeeId, date, id);
      }

      const status = this.normalizeStatus(dto.status ?? current.status);
      let workedMinutes = dto.workedMinutes ?? current.workedMinutes;
      const computed = this.minutesBetween(
        dto.checkInTime ?? current.checkInTime,
        dto.checkOutTime ?? current.checkOutTime,
      );
      if (computed !== null) workedMinutes = computed;
      if (workedMinutes < 0)
        throw new BadRequestException('workedMinutes cannot be negative');

      const updated = await this.repo.preload({
        id,
        ...dto,
        employeeId,
        date,
        status,
        workedMinutes,
      } as any);
      if (!updated) throw new NotFoundException('Attendance not found');
      return await this.repo.save(updated);
    } catch (err: any) {
      if (
        err instanceof BadRequestException ||
        err instanceof NotFoundException ||
        err instanceof ConflictException
      )
        throw err;
      if (this.isDuplicateError(err))
        throw new ConflictException('Duplicate attendance detected');
      throw new InternalServerErrorException('Failed to update attendance');
    }
  }

  async remove(id: string): Promise<void> {
    try {
      const result = await this.repo.delete(id);
      if (!result.affected) throw new NotFoundException('Attendance not found');
    } catch (err) {
      if (err instanceof NotFoundException) throw err;
      throw new InternalServerErrorException('Failed to delete attendance');
    }
  }
  //cron job trigger function
  async consolidateDailyAttendance(date: string): Promise<void> {
    const batchSize = 5000;

    try {
      // total active employees
      const totalEmployees = await this.employeeRepo.count({
        where: { isActive: true },
      });
      if (totalEmployees === 0) return;

      for (let offset = 0; offset < totalEmployees; offset += batchSize) {
        // Fetch batch of active employees
        const employees = await this.employeeRepo.find({
          where: { isActive: true },
          skip: offset,
          take: batchSize,
          relations: ['jobDetails'],
        });

        const employeeIds = employees.map((e) => e.id);

        // Fetch raw attendance for the batch for the given date
        const rawAttendance = await this.timeEntryRepo
          .createQueryBuilder('att')
          .where('att.employeeId IN (:...employeeIds)', { employeeIds })
          .andWhere('att.date = :date', { date })
          .select([
            'att.employeeId',
            'MIN(att.startTime) AS firstCheckIn',
            'MAX(att.endTime) AS lastCheckOut',
          ])
          .groupBy('att.employeeId')
          .getRawMany();

        // Fetch approved leaves for this batch
        const approvedLeaves = await this.leaveRepo.find({
          where: {
            employeeId: In(employeeIds),
            status: LeaveRequestStatus.APPROVED,
            startDate: LessThanOrEqual(date),
            endDate: MoreThanOrEqual(date),
          },
        });

        const leaveMap = approvedLeaves.reduce(
          (acc, leave) => {
            acc[leave.employeeId] = leave;
            return acc;
          },
          {} as Record<string, LeaveRequest>,
        );
        // Prepare attendance records
        const attendancePromises = employees.map(async (emp) => {
          const raw = rawAttendance.find((r) => r.att_employeeId === emp.id);
          const leave = leaveMap[emp.id];

          let checkInTime = raw?.firstCheckIn || null;
          let checkOutTime = raw?.lastCheckOut || null;
          let status: AttendanceStatus;

          if (leave) {
            status = AttendanceStatus.LEAVE;
            checkInTime = null;
            checkOutTime = null;
          } else if (checkInTime && checkOutTime) {
            status = AttendanceStatus.PRESENT;
          } else {
            status = AttendanceStatus.ABSENT;
          }

          const activeJob = emp.jobDetails?.find((job) => job.isActive) || {};
          const activeJobWithShift = emp.jobDetails?.find(
            (job) =>
              job.isActive && job.workTimings?.start && job.workTimings?.end,
          );

          // Calculate working metrics ONLY for PRESENT employees
          const metrics =
            status === AttendanceStatus.PRESENT
              ? await calculateMetricsUsingShift(
                  checkInTime,
                  checkOutTime,
                  activeJobWithShift?.workTimings || null,
                  5,
                )
              : {
                  workedMinutes: 0,
                  lateMinutes: 0,
                  earlyLeaveMinutes: 0,
                  overtimeMinutes: 0,
                  status:AttendanceStatus.ABSENT
                };

          const record = await this.create({
            employeeId:emp.id,
            date,
            status:metrics.status,
            checkInTime,
            checkOutTime,
            workedMinutes: metrics.workedMinutes,
            lateMinutes: metrics.lateMinutes,
            earlyLeaveMinutes: metrics.earlyLeaveMinutes,
            overtimeMinutes: metrics.overtimeMinutes,
            isApproved: true,
            correctionBy: null,
            correctionId: '',
            hrId: activeJobWithShift?.hrId ?? null,
            managerId: activeJobWithShift?.managerId ?? null,
            remarks: leave ? leave.reason : 'Auto consolidated',
          });

          return this.repo.save(record);
        });

        await Promise.all(attendancePromises);
        console.log(
          `Processed batch: ${offset + 1} - ${offset + employees.length}`,
        );
      }

      console.log(`Attendance consolidation completed for ${date}`);
    } catch (err) {
      console.log(date)
      console.error('Error during attendance consolidation:', err);
      throw new InternalServerErrorException(
        'Failed to consolidate attendance',
      );
    }
  }
}
