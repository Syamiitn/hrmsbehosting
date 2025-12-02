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
exports.LeaveRequestService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const leave_request_entity_1 = require("./entities/leave-request.entity");
const employee_job_details_entity_1 = require("../../employee/employee-job-details/entities/employee-job-details.entity");
const leave_balance_entity_1 = require("../leave-balance/entities/leave-balance.entity");
const employee_entity_1 = require("../../employee/employee/entities/employee.entity");
const config_1 = require("@nestjs/config");
let LeaveRequestService = class LeaveRequestService {
    config;
    repo;
    jobDetailsRepo;
    employeeRepo;
    leaveBalanceRepo;
    constructor(config, repo, jobDetailsRepo, employeeRepo, leaveBalanceRepo) {
        this.config = config;
        this.repo = repo;
        this.jobDetailsRepo = jobDetailsRepo;
        this.employeeRepo = employeeRepo;
        this.leaveBalanceRepo = leaveBalanceRepo;
    }
    toDate(value) {
        if (!value)
            return null;
        return value instanceof Date ? value : new Date(value);
    }
    toFixed2(n) {
        if (!Number.isFinite(n))
            throw new common_1.BadRequestException('Invalid totalDays');
        const v = Math.max(0, Math.round(n * 100) / 100);
        return v.toFixed(2);
    }
    inclusiveDays(start, end) {
        const msPerDay = 24 * 60 * 60 * 1000;
        const startUTC = Date.UTC(start.getUTCFullYear(), start.getUTCMonth(), start.getUTCDate());
        const endUTC = Date.UTC(end.getUTCFullYear(), end.getUTCMonth(), end.getUTCDate());
        return Math.floor((endUTC - startUTC) / msPerDay) + 1;
    }
    validateRange(startStr, endStr) {
        const start = this.toDate(startStr);
        const end = this.toDate(endStr);
        if (!start || !end || isNaN(start.getTime()) || isNaN(end.getTime())) {
            throw new common_1.BadRequestException('Invalid startDate or endDate');
        }
        if (end < start)
            throw new common_1.BadRequestException('endDate cannot be before startDate');
        return { start, end };
    }
    computeTotalDays(startStr, endStr, isHalfDay, provided) {
        const { start, end } = this.validateRange(startStr, endStr);
        if (isHalfDay) {
            if (this.inclusiveDays(start, end) !== 1)
                throw new common_1.BadRequestException('Half-day leave must have same start & end date');
            if (provided !== undefined && provided > 0.5)
                throw new common_1.BadRequestException('Half-day leave cannot exceed 0.5 day');
            return this.toFixed2(0.5);
        }
        const days = this.inclusiveDays(start, end);
        if (provided !== undefined && Math.abs(provided - days) > 0.01)
            throw new common_1.BadRequestException('totalDays does not match the date range');
        return this.toFixed2(days);
    }
    async ensureNoOverlap(employeeId, startDate, endDate, status, excludeId) {
        if ([leave_request_entity_1.LeaveRequestStatus.REJECTED, leave_request_entity_1.LeaveRequestStatus.CANCELED].includes(status))
            return;
        const qb = this.repo
            .createQueryBuilder('lr')
            .where('lr.employeeId = :employeeId', { employeeId })
            .andWhere('lr.status IN (:...statuses)', {
            statuses: [leave_request_entity_1.LeaveRequestStatus.PENDING, leave_request_entity_1.LeaveRequestStatus.APPROVED],
        })
            .andWhere('lr.startDate <= :endDate AND lr.endDate >= :startDate', { startDate, endDate });
        if (excludeId)
            qb.andWhere('lr.id != :excludeId', { excludeId });
        const conflict = await qb.getOne();
        if (conflict)
            throw new common_1.ConflictException('Overlapping leave request exists for this period');
    }
    async create(dto) {
        try {
            const status = dto.status ?? leave_request_entity_1.LeaveRequestStatus.PENDING;
            const totalDays = this.computeTotalDays(dto.startDate, dto.endDate, dto.isHalfDay, dto.totalDays);
            const maxLeaves = this.config.get('app.max_leaves', 5);
            if (parseInt(totalDays) > maxLeaves) {
                dto.isManagerApproval = false;
            }
            const employee = await this.employeeRepo.findOne({
                where: { id: dto.employeeId },
            });
            if (!employee) {
                throw new common_1.NotFoundException(`Employee ${dto.employeeId} not found`);
            }
            const leaveBalance = await this.leaveBalanceRepo.findOne({
                where: {
                    employee: { id: employee.id },
                    leaveType: { id: dto.leaveTypeId },
                },
            });
            if (!leaveBalance) {
                throw new common_1.NotFoundException(`No leave balance found for employee ${employee.id} and leave type ${dto.leaveTypeId}`);
            }
            if (parseFloat(totalDays) > (leaveBalance.totalDays - leaveBalance.usedDays)) {
                throw new common_1.BadRequestException('Leave limit exceeded');
            }
            await this.ensureNoOverlap(dto.employeeId, dto.startDate, dto.endDate, status);
            let approvedAt = dto.approvedAt ? this.toDate(dto.approvedAt) : null;
            if (status === leave_request_entity_1.LeaveRequestStatus.APPROVED && !approvedAt)
                approvedAt = new Date();
            const entity = this.repo.create({
                ...dto,
                totalDays,
                status,
                approvedAt: approvedAt ?? null,
            });
            return await this.repo.save(entity);
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException || err instanceof common_1.ConflictException)
                throw err;
            console.log(err);
            throw new common_1.InternalServerErrorException('Failed to create leave request');
        }
    }
    async findAll(query) {
        try {
            const page = query.page ?? 1;
            const limit = query.limit ?? 20;
            const skip = (page - 1) * limit;
            const qb = this.repo
                .createQueryBuilder('lr')
                .leftJoin('lr.employee', 'emp')
                .leftJoin('emp.personalDetails', 'pd')
                .leftJoin('leave_types', 'lt', 'lt.id = lr.leaveTypeId')
                .leftJoin('leave_balances', 'lb', 'lb.employeeId = lr.employeeId AND lb.leaveTypeId = lr.leaveTypeId')
                .leftJoin('emp.jobDetails', 'jd')
                .select([
                'lr.id AS id',
                'lr.startDate AS startDate',
                'lr.endDate AS endDate',
                'lr.totalDays AS totalDays',
                'lr.status AS status',
                'lr.reason AS reason',
                'lr.isHalfDay AS isHalfDay',
                'lr.approvedBy AS approvedBy',
                'lr.approvedAt AS approvedAt',
                'lr.isActive AS isActive',
                'lr.createdAt AS createdAt',
                'lr.updatedAt AS updatedAt',
                'lr.managerId AS managerId',
                'lr.hrId AS hrId',
                'lr.isManagerApproval AS isManagerApproval',
                'lr.ishrApproval AS ishrApproval',
                'emp.id AS employeeId',
                'pd.firstName AS firstName',
                'pd.lastName AS lastName',
                'pd.profilePicUrl AS profilePicUrl',
                'lt.name AS leaveTypeName',
                'lt.id AS leaveTypeId',
                "lb.totalDays AS total",
                "lb.usedDays AS usedDays",
                "lb.carryForward AS carryForward",
                "jd.jobTitle AS jobTitle",
            ])
                .skip(skip)
                .limit(limit);
            if (query.employeeId)
                qb.andWhere('emp.id = :employeeId', { employeeId: query.employeeId });
            if (query.leaveTypeId)
                qb.andWhere('lt.id = :leaveTypeId', { leaveTypeId: query.leaveTypeId });
            if (query.managerId)
                qb.andWhere('lr.managerId = :managerId', { managerId: query.managerId });
            if (query.hrId)
                qb.andWhere('lr.hrId = :hrId', { hrId: query.hrId });
            if (query.status)
                qb.andWhere('LOWER(lr.status) = LOWER(:status)', { status: query.status });
            if (query.outdated === true) {
                const today = new Date().toISOString().split('T')[0];
                qb.andWhere('lr.status = :pendingStatus', { pendingStatus: 'pending' }).andWhere('lr.endDate < :today', { today });
            }
            if (query.startFrom || query.endTo) {
                const from = query.startFrom ?? '0001-01-01';
                const to = query.endTo ?? '9999-12-31';
                qb.andWhere('lr.startDate BETWEEN :from AND :to', { from, to });
            }
            if (query.search) {
                const term = `%${query.search.toLowerCase()}%`;
                qb.andWhere('(LOWER(lr.reason) LIKE :term OR LOWER(pd.firstName) LIKE :term OR LOWER(pd.lastName) LIKE :term)', { term });
            }
            const sortBy = query.sortBy ?? 'lr.createdAt';
            const sortOrder = (query.sortOrder ?? 'DESC').toUpperCase();
            qb.orderBy(sortBy, sortOrder);
            const results = await qb.getRawMany();
            return results.map((r) => ({
                id: r.id,
                startDate: r.startDate,
                endDate: r.endDate,
                totalDays: Number(r.totalDays),
                status: r.status,
                reason: r.reason,
                isHalfDay: r.isHalfDay,
                approvedBy: r.approvedBy,
                approvedAt: r.approvedAt,
                isActive: r.isActive,
                createdAt: r.createdAt,
                updatedAt: r.updatedAt,
                managerId: r.managerId,
                hrId: r.hrId,
                isManagerApproval: r.isManagerApproval,
                ishrApproval: r.ishrApproval,
                employee: {
                    id: r.employeeId ?? null,
                    firstName: r.firstName ?? null,
                    lastName: r.lastName ?? null,
                    profilePicUrl: r.profilePicUrl ?? null,
                    jobTitle: r.jobTitle ?? null,
                },
                leaveType: {
                    name: r.leaveTypeName ?? null,
                    id: r.leaveTypeId ?? null,
                    totalDays: r.total ?? 0,
                    usedDays: r.usedDays ?? 0,
                    carryforward: r.carryforward ?? 0
                },
            }));
        }
        catch (err) {
            console.error('SQL error in findAll:', err);
            throw new common_1.InternalServerErrorException('Failed to fetch leave requests');
        }
    }
    async findOne(id) {
        try {
            const qb = this.repo
                .createQueryBuilder('lr')
                .leftJoin('employees', 'emp', 'emp.id = lr.employeeId')
                .leftJoin('employee_personal_details', 'pd', 'pd.employeeId = emp.id')
                .leftJoin('leave_types', 'lt', 'lt.id = lr.leaveTypeId')
                .select([
                'lr.id AS id',
                'lr.employeeId AS employeeId',
                'lr.startDate AS startDate',
                'lr.endDate AS endDate',
                'lr.totalDays AS totalDays',
                'lr.status AS status',
                'lr.reason AS reason',
                'lr.isHalfDay AS isHalfDay',
                'lr.approvedBy AS approvedBy',
                'lr.approvedAt AS approvedAt',
                'lr.isActive AS isActive',
                'lr.createdAt AS createdAt',
                'lr.updatedAt AS updatedAt',
                'lt.name AS leaveTypeName',
                'pd.firstName AS firstName',
                'pd.lastName AS lastName',
                'pd.profilePicUrl AS profilePicUrl',
            ])
                .where('lr.id = :id', { id });
            const r = await qb.getRawOne();
            if (!r)
                throw new common_1.NotFoundException('Leave request not found');
            return {
                id: r.id,
                employeeId: r.employeeId,
                startDate: r.startDate,
                endDate: r.endDate,
                totalDays: r.totalDays,
                status: r.status,
                reason: r.reason,
                isHalfDay: r.isHalfDay,
                approvedBy: r.approvedBy,
                approvedAt: r.approvedAt,
                isActive: r.isActive,
                createdAt: r.createdAt,
                updatedAt: r.updatedAt,
                employee: {
                    firstName: r.firstName ?? null,
                    lastName: r.lastName ?? null,
                    profilePicUrl: r.profilePicUrl ?? null,
                },
                leaveType: {
                    name: r.leaveTypeName ?? null,
                },
            };
        }
        catch (err) {
            console.error('SQL error in findOne:', err);
            throw new common_1.InternalServerErrorException('Failed to fetch leave request');
        }
    }
    async update(id, dto) {
        try {
            const current = await this.repo.findOne({
                where: { id },
                relations: ['employee'],
            });
            if (!current)
                throw new common_1.NotFoundException('Leave request not found');
            const startDate = dto.startDate ?? current.startDate;
            const endDate = dto.endDate ?? current.endDate;
            const isHalfDay = dto.isHalfDay ?? current.isHalfDay;
            const nextStatus = dto.status ?? current.status;
            const totalDays = this.computeTotalDays(startDate, endDate, isHalfDay, dto.totalDays);
            await this.ensureNoOverlap(current.employeeId, startDate, endDate, nextStatus, id);
            let approvedAt = dto.approvedAt
                ? this.toDate(dto.approvedAt)
                : undefined;
            if (nextStatus === leave_request_entity_1.LeaveRequestStatus.APPROVED && !approvedAt)
                approvedAt = current.approvedAt ?? new Date();
            const updated = await this.repo.preload({
                id,
                ...dto,
                startDate,
                endDate,
                isHalfDay,
                status: nextStatus,
                totalDays,
                approvedAt: approvedAt !== undefined ? approvedAt : current.approvedAt,
            });
            if (!updated)
                throw new common_1.NotFoundException('Leave request not found');
            const saved = await this.repo.save(updated);
            if (current.status !== leave_request_entity_1.LeaveRequestStatus.APPROVED && nextStatus === leave_request_entity_1.LeaveRequestStatus.APPROVED) {
                const employee = current.employee ??
                    (await this.employeeRepo.findOne({ where: { id: current.employeeId } }));
                if (!employee) {
                    console.warn(`Employee ${current.employeeId} not found`);
                    return saved;
                }
                const leaveBalance = await this.leaveBalanceRepo.findOne({
                    where: {
                        employee: { id: employee.id },
                        leaveType: { id: current.leaveTypeId },
                    },
                });
                if (!leaveBalance) {
                    console.warn(`No leave balance found for employee ${employee.id} and leave type ${current.leaveTypeId}`);
                    return saved;
                }
                leaveBalance.usedDays = Number(leaveBalance.usedDays ?? 0) + Number(totalDays);
                await this.leaveBalanceRepo.save(leaveBalance);
                console.log(`Used leave updated for employee ${employee.id}`);
            }
            return saved;
        }
        catch (err) {
            throw err;
        }
    }
    async remove(id) {
        const result = await this.repo.delete(id);
        if (!result.affected)
            throw new common_1.NotFoundException('Leave request not found');
    }
    async findByEmployeeId(employeeId) {
        try {
            const qb = this.repo
                .createQueryBuilder('lr')
                .leftJoin('employees', 'emp', 'emp.id = lr.employeeId')
                .leftJoin('employee_personal_details', 'pd', 'pd.employeeId = emp.id')
                .leftJoin('leave_types', 'lt', 'lt.id = lr.leaveTypeId')
                .select([
                'lr.id AS id',
                'lr.employeeId AS employeeId',
                'lr.startDate AS startDate',
                'lr.endDate AS endDate',
                'lr.totalDays AS totalDays',
                'lr.status AS status',
                'lr.reason AS reason',
                'lr.isHalfDay AS isHalfDay',
                'lr.approvedBy AS approvedBy',
                'lr.approvedAt AS approvedAt',
                'lr.isActive AS isActive',
                'lr.createdAt AS createdAt',
                'lr.updatedAt AS updatedAt',
                'lt.name AS leaveTypeName',
                'pd.firstName AS firstName',
                'pd.lastName AS lastName',
                'pd.profilePicUrl AS profilePicUrl',
            ])
                .where('lr.employeeId = :employeeId', { employeeId })
                .orderBy('lr.createdAt', 'DESC');
            const results = await qb.getRawMany();
            return results.map((r) => ({
                id: r.id,
                employeeId: r.employeeId,
                startDate: r.startDate,
                endDate: r.endDate,
                totalDays: r.totalDays,
                status: r.status,
                reason: r.reason,
                isHalfDay: r.isHalfDay,
                approvedBy: r.approvedBy,
                approvedAt: r.approvedAt,
                isActive: r.isActive,
                createdAt: r.createdAt,
                updatedAt: r.updatedAt,
                employee: {
                    firstName: r.firstName ?? null,
                    lastName: r.lastName ?? null,
                    profilePicUrl: r.profilePicUrl ?? null,
                },
                leaveType: {
                    name: r.leaveTypeName ?? null,
                },
            }));
        }
        catch (err) {
            console.error('SQL error in findByEmployeeId:', err);
            throw new common_1.InternalServerErrorException('Failed to fetch leave requests');
        }
    }
    async findByManagerId(managerId, status) {
        try {
            const employees = await this.jobDetailsRepo.find({
                where: { managerId },
            });
            const employeeIds = employees.map((e) => e.employeeId).filter(Boolean);
            if (!employeeIds.length)
                return [];
            const qb = this.repo
                .createQueryBuilder('lr')
                .leftJoin('employees', 'emp', 'emp.id = lr.employeeId')
                .leftJoin('employee_personal_details', 'pd', 'pd.employeeId = emp.id')
                .leftJoin('leave_types', 'lt', 'lt.id = lr.leaveTypeId')
                .select([
                'lr.id AS id',
                'lr.employeeId AS employeeId',
                'lr.startDate AS startDate',
                'lr.endDate AS endDate',
                'lr.totalDays AS totalDays',
                'lr.status AS status',
                'lr.reason AS reason',
                'lr.isHalfDay AS isHalfDay',
                'lr.approvedBy AS approvedBy',
                'lr.approvedAt AS approvedAt',
                'lr.isActive AS isActive',
                'lr.createdAt AS createdAt',
                'lr.updatedAt AS updatedAt',
                'lt.name AS leaveTypeName',
                'pd.firstName AS firstName',
                'pd.lastName AS lastName',
                'pd.profilePicUrl AS profilePicUrl',
            ])
                .where('lr.employeeId IN (:...employeeIds)', { employeeIds })
                .orderBy('lr.createdAt', 'DESC');
            if (status) {
                qb.andWhere('LOWER(lr.status) = LOWER(:status)', { status });
            }
            const results = await qb.getRawMany();
            return results.map((r) => ({
                id: r.id,
                employeeId: r.employeeId,
                startDate: r.startDate,
                endDate: r.endDate,
                totalDays: r.totalDays,
                status: r.status,
                reason: r.reason,
                isHalfDay: r.isHalfDay,
                approvedBy: r.approvedBy,
                approvedAt: r.approvedAt,
                isActive: r.isActive,
                createdAt: r.createdAt,
                updatedAt: r.updatedAt,
                employee: {
                    firstName: r.firstName ?? null,
                    lastName: r.lastName ?? null,
                    profilePicUrl: r.profilePicUrl ?? null,
                },
                leaveType: {
                    name: r.leaveTypeName ?? null,
                },
            }));
        }
        catch (err) {
            console.error('SQL error in findByManagerId:', err);
            throw new common_1.InternalServerErrorException('Failed to fetch manager leave requests');
        }
    }
};
exports.LeaveRequestService = LeaveRequestService;
exports.LeaveRequestService = LeaveRequestService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, typeorm_1.InjectRepository)(leave_request_entity_1.LeaveRequest)),
    __param(2, (0, typeorm_1.InjectRepository)(employee_job_details_entity_1.EmployeeJobDetails)),
    __param(3, (0, typeorm_1.InjectRepository)(employee_entity_1.Employee)),
    __param(4, (0, typeorm_1.InjectRepository)(leave_balance_entity_1.LeaveBalance)),
    __metadata("design:paramtypes", [config_1.ConfigService,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], LeaveRequestService);
//# sourceMappingURL=leave-request.service.js.map