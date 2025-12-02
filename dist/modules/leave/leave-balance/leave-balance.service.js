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
exports.LeaveBalanceService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const leave_balance_entity_1 = require("./entities/leave-balance.entity");
const typeorm_2 = require("typeorm");
const employee_entity_1 = require("../../employee/employee/entities/employee.entity");
const leave_request_entity_1 = require("../leave-request/entities/leave-request.entity");
const leave_type_entity_1 = require("../leave-type/entities/leave-type.entity");
let LeaveBalanceService = class LeaveBalanceService {
    employeeRepo;
    repo;
    leaveRequestRepo;
    leaveTypeRepo;
    constructor(employeeRepo, repo, leaveRequestRepo, leaveTypeRepo) {
        this.employeeRepo = employeeRepo;
        this.repo = repo;
        this.leaveRequestRepo = leaveRequestRepo;
        this.leaveTypeRepo = leaveTypeRepo;
    }
    async create(dto) {
        const balance = await this.repo.create({
            employee: { id: dto.employeeId },
            leaveType: { id: dto.leaveTypeId },
            totalDays: dto.totalDays,
            usedDays: dto.usedDays,
            carryForward: dto.carryForward,
        });
        return await this.repo.save(balance);
    }
    async find() {
        return this.repo.find();
    }
    async findAll(query) {
        try {
            const page = query.page ?? 1;
            const limit = query.limit ?? 20;
            const skip = (page - 1) * limit;
            const empQb = this.employeeRepo
                .createQueryBuilder("employee")
                .leftJoin("employee.jobDetails", "jobDetails")
                .leftJoin("employee.personalDetails", "personalDetails")
                .select("employee.id")
                .skip(skip)
                .take(limit);
            if (query.hrId) {
                empQb.andWhere("jobDetails.hrId = :hrId", { hrId: query.hrId });
            }
            if (query.managerId) {
                empQb.andWhere("jobDetails.managerId = :managerId", { managerId: query.managerId });
            }
            if (query.employeeId) {
                empQb.andWhere("employee.id = :employeeId", { employeeId: query.employeeId });
            }
            if (query.search) {
                const term = `%${query.search.toLowerCase()}%`;
                empQb.andWhere(new typeorm_2.Brackets((qb) => {
                    qb.where("LOWER(employee.employeeCode) LIKE :term", { term })
                        .orWhere("LOWER(personalDetails.firstName) LIKE :term", { term })
                        .orWhere("LOWER(personalDetails.lastName) LIKE :term", { term });
                }));
            }
            const employeeRows = await empQb.getRawMany();
            const employeeIds = employeeRows.map((e) => e.employee_id);
            if (employeeIds.length === 0) {
                return { data: [], page, limit, totalCount: 0, hasNextPage: false };
            }
            const totalCount = await empQb.getCount();
            const lbQb = this.repo
                .createQueryBuilder("lb")
                .leftJoinAndSelect("lb.employee", "employee")
                .leftJoinAndSelect("employee.personalDetails", "personalDetails")
                .leftJoinAndSelect("employee.jobDetails", "jobDetails")
                .leftJoinAndSelect("lb.leaveType", "leaveType")
                .where("employee.id IN (:...employeeIds)", { employeeIds });
            if (query.leaveTypeId) {
                lbQb.andWhere("leaveType.id = :leaveTypeId", { leaveTypeId: query.leaveTypeId });
            }
            if (query.isLimitReached) {
                lbQb.andWhere("lb.totalDays - lb.usedDays > 0");
            }
            const leaveBalances = await lbQb.getMany();
            const data = Object.values(leaveBalances.reduce((acc, record) => {
                const empId = record.employee.id;
                if (!acc[empId]) {
                    acc[empId] = {
                        ...record.employee,
                        leaveBalances: [],
                    };
                }
                acc[empId].leaveBalances.push(record);
                return acc;
            }, {}));
            const hasNextPage = page * limit < totalCount;
            return {
                data,
                page,
                limit,
                totalCount,
                hasNextPage,
            };
        }
        catch (err) {
            throw err;
        }
    }
    async findOne(id) {
        return this.repo.findOneBy({ id });
    }
    async update(dto) {
        await this.repo.update(dto.id, {
            totalDays: dto.totalDays,
            usedDays: dto.usedDays,
            carryForward: dto.carryForward,
        });
        return this.findOne(dto.id);
    }
    async remove(id) {
        return this.repo.delete(id);
    }
    async adjustBalance(dto) {
        const { employeeId, leaveTypeId, adjustment, reason, reference, createdByUserId, isCompOff, earnedFrom } = dto;
        if (isCompOff && adjustment > 0 && !earnedFrom) {
            throw new common_1.BadRequestException('earnedFrom is required for comp-off credit');
        }
        const balance = await this.repo.findOne({
            where: {
                employee: { id: employeeId },
                leaveType: { id: leaveTypeId },
            },
            relations: ['employee', 'leaveType'],
        });
        if (!balance) {
            throw new common_1.NotFoundException(`Leave balance not found for employee ${employeeId} and type ${leaveTypeId}`);
        }
        const before = balance.usedDays;
        let after = before - adjustment;
        if (after < 0) {
            throw new common_1.BadRequestException('Leave balance cannot be negative.');
        }
        balance.usedDays = after;
        balance.updatedAt = new Date();
        let reasons = JSON.parse(balance.reason) ?? {};
        reasons[reason] = new Date();
        balance.reason = JSON.stringify(reasons);
        balance.isCompOff = !!isCompOff;
        balance.compOffEarnedFrom = (isCompOff && adjustment > 0 && earnedFrom) ? new Date(earnedFrom) : null;
        balance.lastUpdatedByUserId = createdByUserId;
        await this.repo.save(balance);
        return {
            message: adjustment >= 0 ? 'Leave credited successfully' : 'Leave deducted successfully',
            employeeId,
            leaveTypeId,
            before,
            change: adjustment,
            after,
            reason,
            reference,
            updatedAt: balance.updatedAt,
            isCompOff: balance.isCompOff,
            compOffEarnedFrom: balance.compOffEarnedFrom,
        };
    }
    async convert(dto) {
        const queryRunner = this.repo.manager.connection.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();
        try {
            const fromRecord = await queryRunner.manager.findOne(leave_balance_entity_1.LeaveBalance, {
                where: { employee: { id: dto.employeeId }, leaveType: { id: dto.fromLeaveTypeId } },
                lock: { mode: 'pessimistic_write' },
            });
            if (!fromRecord) {
                throw new common_1.NotFoundException('FROM leave type balance not found for this employee');
            }
            const toRecord = await queryRunner.manager.findOne(leave_balance_entity_1.LeaveBalance, {
                where: { employee: { id: dto.employeeId }, leaveType: { id: dto.toLeaveTypeId } },
                lock: { mode: 'pessimistic_write' },
            });
            if (!toRecord) {
                throw new common_1.NotFoundException('TO leave type balance not found for this employee');
            }
            const availableFromDays = Number(fromRecord.totalDays ?? 0) - Number(fromRecord.usedDays ?? 0);
            if (availableFromDays < dto.duration) {
                throw new common_1.BadRequestException(`Cannot move ${dto.duration} days. Only ${availableFromDays} days available in FROM type.`);
            }
            fromRecord.usedDays = Number(fromRecord.usedDays ?? 0) + dto.duration;
            toRecord.usedDays = Number(toRecord.usedDays ?? 0) - dto.duration;
            if (toRecord.usedDays < 0)
                toRecord.usedDays = 0;
            fromRecord.updatedAt = new Date();
            toRecord.updatedAt = new Date();
            await queryRunner.manager.save(leave_balance_entity_1.LeaveBalance, fromRecord);
            await queryRunner.manager.save(leave_balance_entity_1.LeaveBalance, toRecord);
            let updatedLeaveRequest = null;
            if (dto.leaveRequestId) {
                const lr = await queryRunner.manager.findOne(leave_request_entity_1.LeaveRequest, { where: { id: dto.leaveRequestId } });
                if (!lr)
                    throw new common_1.NotFoundException('Leave request not found');
                lr.leaveTypeId = dto.toLeaveTypeId;
                await queryRunner.manager.save(leave_request_entity_1.LeaveRequest, lr);
                updatedLeaveRequest = lr;
            }
            await queryRunner.commitTransaction();
            return {
                message: 'Leave conversion successful',
                movedDays: dto.duration,
                from: fromRecord,
                to: toRecord,
                updatedLeaveRequest,
            };
        }
        catch (err) {
            await queryRunner.rollbackTransaction();
            throw err;
        }
        finally {
            await queryRunner.release();
        }
    }
    async getEmployeesUnderManager(managerId) {
        return await this.employeeRepo
            .createQueryBuilder('e')
            .innerJoin('employee_job_details', 'jd', 'jd.employeeId = e.id')
            .where('jd.managerId = :managerId', { managerId })
            .getMany();
    }
    getCurrentMonthRange() {
        const now = new Date();
        const start = new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0, 0);
        const end = new Date(now.getFullYear(), now.getMonth() + 1, 1, 0, 0, 0, 0);
        return { start, end };
    }
    async getTotalAllocatedDays(employeeIds) {
        return await this.repo
            .createQueryBuilder('lb')
            .select('lb.leaveTypeId', 'leaveTypeId')
            .addSelect('SUM(lb.totalDays)', 'totalDays')
            .where('lb.employeeId IN (:...ids)', { ids: employeeIds })
            .groupBy('lb.leaveTypeId')
            .getRawMany();
    }
    async getMonthlyUsedDays(employeeIds, start, end) {
        return await this.leaveRequestRepo
            .createQueryBuilder('lr')
            .select('lr.leaveTypeId', 'leaveTypeId')
            .addSelect('SUM(lr.totalDays)', 'usedDays')
            .where('lr.employeeId IN (:...ids)', { ids: employeeIds })
            .andWhere('lr.status = :status', { status: 'approved' })
            .andWhere('lr.startDate >= :start', { start })
            .andWhere('lr.startDate < :end', { end })
            .groupBy('lr.leaveTypeId')
            .getRawMany();
    }
    async getMonthlyLeaveTrend(employeeIds) {
        const now = new Date();
        const months = [];
        for (let i = 5; i >= 0; i--) {
            const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
            months.push({
                label: d.toLocaleString('en-US', { month: 'short' }),
                year: d.getFullYear(),
                month: d.getMonth()
            });
        }
        const trend = [];
        for (const m of months) {
            const start = new Date(m.year, m.month, 1);
            const end = new Date(m.year, m.month + 1, 1);
            const result = await this.leaveRequestRepo
                .createQueryBuilder('lr')
                .select('SUM(lr.totalDays)', 'usedDays')
                .where('lr.employeeId IN (:...ids)', { ids: employeeIds })
                .andWhere('lr.status = :status', { status: 'approved' })
                .andWhere('lr.startDate >= :start', { start })
                .andWhere('lr.startDate < :end', { end })
                .getRawOne();
            trend.push({
                month: m.label,
                value: Number(result?.usedDays || 0)
            });
        }
        return trend;
    }
    async getTeamSummary(managerId) {
        const employees = await this.getEmployeesUnderManager(managerId);
        if (employees.length === 0) {
            return {
                leaveUtilization: [],
                monthlyTrend: []
            };
        }
        const employeeIds = employees.map(e => e.id);
        const { start, end } = this.getCurrentMonthRange();
        const allocated = await this.getTotalAllocatedDays(employeeIds);
        const used = await this.getMonthlyUsedDays(employeeIds, start, end);
        const allocatedMap = {};
        allocated.forEach(a => allocatedMap[a.leaveTypeId] = Number(a.totalDays));
        const usedMap = {};
        used.forEach(u => usedMap[u.leaveTypeId] = Number(u.usedDays));
        const leaveTypeIds = [
            ...new Set([...Object.keys(allocatedMap), ...Object.keys(usedMap)])
        ];
        const leaveTypes = await this.leaveTypeRepo.findByIds(leaveTypeIds);
        const leaveTypeMap = {};
        leaveTypes.forEach(lt => leaveTypeMap[lt.id] = lt.name);
        const leaveUtilization = leaveTypeIds.map(ltId => ({
            leaveTypeId: ltId,
            leaveTypeName: leaveTypeMap[ltId] ?? 'Unknown',
            totalDays: allocatedMap[ltId] ?? 0,
            totalUsedDays: usedMap[ltId] ?? 0
        }));
        const monthlyTrend = await this.getMonthlyLeaveTrend(employeeIds);
        return {
            leaveUtilization,
            monthlyTrend
        };
    }
};
exports.LeaveBalanceService = LeaveBalanceService;
exports.LeaveBalanceService = LeaveBalanceService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(employee_entity_1.Employee)),
    __param(1, (0, typeorm_1.InjectRepository)(leave_balance_entity_1.LeaveBalance)),
    __param(2, (0, typeorm_1.InjectRepository)(leave_request_entity_1.LeaveRequest)),
    __param(3, (0, typeorm_1.InjectRepository)(leave_type_entity_1.LeaveType)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], LeaveBalanceService);
//# sourceMappingURL=leave-balance.service.js.map