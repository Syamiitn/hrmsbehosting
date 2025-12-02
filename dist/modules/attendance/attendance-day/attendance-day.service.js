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
exports.AttendanceDayService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const attendance_day_entity_1 = require("./entities/attendance-day.entity");
const employee_entity_1 = require("../../employee/employee/entities/employee.entity");
const leave_request_entity_1 = require("../../leave/leave-request/entities/leave-request.entity");
const attendance_metrics_helper_1 = require("../helpers/attendance-metrics.helper");
const attendance_time_entry_entity_1 = require("../attendance-time-entry/entities/attendance-time-entry.entity");
let AttendanceDayService = class AttendanceDayService {
    repo;
    leaveRepo;
    employeeRepo;
    timeEntryRepo;
    constructor(repo, leaveRepo, employeeRepo, timeEntryRepo) {
        this.repo = repo;
        this.leaveRepo = leaveRepo;
        this.employeeRepo = employeeRepo;
        this.timeEntryRepo = timeEntryRepo;
    }
    isDuplicateError(err) {
        return err?.code === 'ER_DUP_ENTRY' || err?.code === '23505';
    }
    toDate(value) {
        if (!value)
            return null;
        return value instanceof Date ? value : new Date(value);
    }
    parseTime(t) {
        if (!t)
            return null;
        const m = /^([0-1]\d|2[0-3]):([0-5]\d)(?::([0-5]\d))?$/.exec(t);
        if (!m)
            throw new common_1.BadRequestException('Invalid time format, expected HH:MM[:SS]');
        return { h: parseInt(m[1], 10), m: parseInt(m[2], 10) };
    }
    minutesBetween(checkIn, checkOut) {
        const a = this.parseTime(checkIn);
        const b = this.parseTime(checkOut);
        if (!a || !b)
            return null;
        const start = a.h * 60 + a.m;
        const end = b.h * 60 + b.m;
        if (end < start)
            throw new common_1.BadRequestException('checkOutTime cannot be before checkInTime');
        return end - start;
    }
    async ensureUnique(employeeId, date, excludeId) {
        const existing = await this.repo.findOne({ where: { employeeId, date } });
        if (existing && existing.id !== excludeId) {
            throw new common_1.ConflictException('Attendance already recorded for this employee and date');
        }
    }
    normalizeStatus(status) {
        return status ?? attendance_day_entity_1.AttendanceStatus.PRESENT;
    }
    async create(dto) {
        try {
            const d = this.toDate(dto.date);
            if (!d || isNaN(d.getTime()))
                throw new common_1.BadRequestException('Invalid date');
            await this.ensureUnique(dto.employeeId, dto.date);
            const status = this.normalizeStatus(dto.status);
            let workedMinutes = dto.workedMinutes ?? 0;
            const computed = this.minutesBetween(dto.checkInTime ?? null, dto.checkOutTime ?? null);
            if (computed !== null)
                workedMinutes = computed;
            if (workedMinutes < 0)
                throw new common_1.BadRequestException('workedMinutes cannot be negative');
            const entity = this.repo.create({
                ...dto,
                status,
                workedMinutes,
            });
            return await this.repo.save(entity);
        }
        catch (err) {
            console.log(err);
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.ConflictException)
                throw err;
            if (this.isDuplicateError(err))
                throw new common_1.ConflictException('Duplicate attendance detected');
            throw new common_1.InternalServerErrorException('Failed to create attendance');
        }
    }
    async findAll(query = {}) {
        try {
            const qb = this.repo
                .createQueryBuilder('attendance')
                .leftJoinAndSelect('attendance.employee', 'employee')
                .leftJoinAndSelect('employee.personalDetails', 'personalDetails')
                .leftJoinAndSelect('employee.jobDetails', 'jobDetails');
            if (query.employeeId) {
                qb.andWhere('attendance.employeeId = :employeeId', {
                    employeeId: query.employeeId,
                });
            }
            if (query.status) {
                qb.andWhere('attendance.status = :status', {
                    status: query.status,
                });
            }
            if (query.hrId) {
                qb.andWhere('jobDetails.hrId = :hrId', { hrId: query.hrId });
            }
            if (query.managerId) {
                qb.andWhere('jobDetails.managerId = :managerId', {
                    managerId: query.managerId,
                });
            }
            if (query.departmentId) {
                qb.andWhere('jobDetails.departmentId = :departmentId', {
                    departmentId: query.departmentId,
                });
            }
            if (query.search) {
                const term = `%${query.search}%`;
                qb.andWhere(`(personalDetails.firstName LIKE :term
        OR personalDetails.lastName LIKE :term)`, { term });
            }
            if (typeof query.isApproved === 'boolean') {
                qb.andWhere('attendance.isApproved = :isApproved', {
                    isApproved: query.isApproved,
                });
            }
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
            const orderBy = query.sortBy ?? 'createdAt';
            const orderDir = (query.sortOrder ?? 'DESC');
            qb.orderBy(`attendance.${orderBy}`, orderDir);
            if (query.page && query.limit) {
                qb.skip((query.page - 1) * query.limit);
                qb.take(query.limit);
            }
            return await qb.getMany();
        }
        catch (err) {
            console.log(err);
            throw new common_1.InternalServerErrorException('Failed to fetch attendance');
        }
    }
    async findOne(id) {
        try {
            const entity = await this.repo.findOne({ where: { id } });
            if (!entity)
                throw new common_1.NotFoundException('Attendance not found');
            return entity;
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to fetch attendance');
        }
    }
    async update(id, dto) {
        try {
            const current = await this.repo.findOne({ where: { id } });
            if (!current)
                throw new common_1.NotFoundException('Attendance not found');
            const employeeId = dto.employeeId ?? current.employeeId;
            const date = dto.date ?? current.date;
            if (dto.employeeId || dto.date) {
                await this.ensureUnique(employeeId, date, id);
            }
            const status = this.normalizeStatus(dto.status ?? current.status);
            let workedMinutes = dto.workedMinutes ?? current.workedMinutes;
            const computed = this.minutesBetween(dto.checkInTime ?? current.checkInTime, dto.checkOutTime ?? current.checkOutTime);
            if (computed !== null)
                workedMinutes = computed;
            if (workedMinutes < 0)
                throw new common_1.BadRequestException('workedMinutes cannot be negative');
            const updated = await this.repo.preload({
                id,
                ...dto,
                employeeId,
                date,
                status,
                workedMinutes,
            });
            if (!updated)
                throw new common_1.NotFoundException('Attendance not found');
            return await this.repo.save(updated);
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.NotFoundException ||
                err instanceof common_1.ConflictException)
                throw err;
            if (this.isDuplicateError(err))
                throw new common_1.ConflictException('Duplicate attendance detected');
            throw new common_1.InternalServerErrorException('Failed to update attendance');
        }
    }
    async remove(id) {
        try {
            const result = await this.repo.delete(id);
            if (!result.affected)
                throw new common_1.NotFoundException('Attendance not found');
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to delete attendance');
        }
    }
    async consolidateDailyAttendance(date) {
        const batchSize = 5000;
        try {
            const totalEmployees = await this.employeeRepo.count({
                where: { isActive: true },
            });
            if (totalEmployees === 0)
                return;
            for (let offset = 0; offset < totalEmployees; offset += batchSize) {
                const employees = await this.employeeRepo.find({
                    where: { isActive: true },
                    skip: offset,
                    take: batchSize,
                    relations: ['jobDetails'],
                });
                const employeeIds = employees.map((e) => e.id);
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
                const approvedLeaves = await this.leaveRepo.find({
                    where: {
                        employeeId: (0, typeorm_2.In)(employeeIds),
                        status: leave_request_entity_1.LeaveRequestStatus.APPROVED,
                        startDate: (0, typeorm_2.LessThanOrEqual)(date),
                        endDate: (0, typeorm_2.MoreThanOrEqual)(date),
                    },
                });
                const leaveMap = approvedLeaves.reduce((acc, leave) => {
                    acc[leave.employeeId] = leave;
                    return acc;
                }, {});
                const attendancePromises = employees.map(async (emp) => {
                    const raw = rawAttendance.find((r) => r.att_employeeId === emp.id);
                    const leave = leaveMap[emp.id];
                    let checkInTime = raw?.firstCheckIn || null;
                    let checkOutTime = raw?.lastCheckOut || null;
                    let status;
                    if (leave) {
                        status = attendance_day_entity_1.AttendanceStatus.LEAVE;
                        checkInTime = null;
                        checkOutTime = null;
                    }
                    else if (checkInTime && checkOutTime) {
                        status = attendance_day_entity_1.AttendanceStatus.PRESENT;
                    }
                    else {
                        status = attendance_day_entity_1.AttendanceStatus.ABSENT;
                    }
                    const activeJob = emp.jobDetails?.find((job) => job.isActive) || {};
                    const activeJobWithShift = emp.jobDetails?.find((job) => job.isActive && job.workTimings?.start && job.workTimings?.end);
                    const metrics = status === attendance_day_entity_1.AttendanceStatus.PRESENT
                        ? await (0, attendance_metrics_helper_1.calculateMetricsUsingShift)(checkInTime, checkOutTime, activeJobWithShift?.workTimings || null, 5)
                        : {
                            workedMinutes: 0,
                            lateMinutes: 0,
                            earlyLeaveMinutes: 0,
                            overtimeMinutes: 0,
                            status: attendance_day_entity_1.AttendanceStatus.ABSENT
                        };
                    const record = await this.create({
                        employeeId: emp.id,
                        date,
                        status: metrics.status,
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
                console.log(`Processed batch: ${offset + 1} - ${offset + employees.length}`);
            }
            console.log(`Attendance consolidation completed for ${date}`);
        }
        catch (err) {
            console.log(date);
            console.error('Error during attendance consolidation:', err);
            throw new common_1.InternalServerErrorException('Failed to consolidate attendance');
        }
    }
};
exports.AttendanceDayService = AttendanceDayService;
exports.AttendanceDayService = AttendanceDayService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(attendance_day_entity_1.AttendanceDay)),
    __param(1, (0, typeorm_1.InjectRepository)(leave_request_entity_1.LeaveRequest)),
    __param(2, (0, typeorm_1.InjectRepository)(employee_entity_1.Employee)),
    __param(3, (0, typeorm_1.InjectRepository)(attendance_time_entry_entity_1.AttendanceTimeEntry)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], AttendanceDayService);
//# sourceMappingURL=attendance-day.service.js.map