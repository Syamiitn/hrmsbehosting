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
exports.LeaveAssignmentService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const leave_assignment_entity_1 = require("./entities/leave-assignment.entity");
let LeaveAssignmentService = class LeaveAssignmentService {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    isDuplicateError(err) {
        return err?.code === 'ER_DUP_ENTRY' || err?.code === '23505';
    }
    toDate(value) {
        if (!value)
            return null;
        return value instanceof Date ? value : new Date(value);
    }
    ymd(date) {
        return date.toISOString().slice(0, 10);
    }
    validateRange(startStr, endStr) {
        const start = this.toDate(startStr);
        const end = this.toDate(endStr);
        if (!start || !end || isNaN(start.getTime()) || isNaN(end.getTime())) {
            throw new common_1.BadRequestException('Invalid periodStart or periodEnd');
        }
        if (end < start)
            throw new common_1.BadRequestException('periodEnd cannot be before periodStart');
        return { start, end };
    }
    toFixed2(n) {
        const v = Number.isFinite(n) ? n : 0;
        if (v < 0)
            throw new common_1.BadRequestException('Values cannot be negative');
        return (Math.round(v * 100) / 100).toFixed(2);
    }
    computeBalance(parts) {
        const opening = Number(parts.openingBalance ?? 0);
        const alloc = Number(parts.allocated ?? 0);
        const carry = Number(parts.carriedForward ?? 0);
        const used = Number(parts.used ?? 0);
        const openingS = this.toFixed2(opening);
        const allocS = this.toFixed2(alloc);
        const carryS = this.toFixed2(carry);
        const usedS = this.toFixed2(used);
        const balanceN = opening + alloc + carry - used;
        if (balanceN < 0)
            throw new common_1.BadRequestException('Computed balance cannot be negative');
        const balanceS = this.toFixed2(balanceN);
        if (parts.providedBalance !== undefined) {
            const provided = this.toFixed2(parts.providedBalance);
            if (provided !== balanceS) {
                throw new common_1.BadRequestException('Provided balance does not match computed balance');
            }
        }
        return {
            openingBalance: openingS,
            allocated: allocS,
            carriedForward: carryS,
            used: usedS,
            balance: balanceS,
        };
    }
    async ensureUniquePeriod(employeeId, leaveTypeId, periodStart, periodEnd, excludeId) {
        const existing = await this.repo.findOne({
            where: { employeeId, leaveTypeId, periodStart, periodEnd },
        });
        if (existing && existing.id !== excludeId) {
            throw new common_1.ConflictException('Leave assignment already exists for this period');
        }
    }
    async create(dto) {
        try {
            this.validateRange(dto.periodStart, dto.periodEnd);
            await this.ensureUniquePeriod(dto.employeeId, dto.leaveTypeId, dto.periodStart, dto.periodEnd);
            const amounts = this.computeBalance({
                openingBalance: dto.openingBalance,
                allocated: dto.allocated,
                carriedForward: dto.carriedForward,
                used: dto.used,
                providedBalance: dto.balance,
            });
            const entity = this.repo.create({
                ...dto,
                ...amounts,
            });
            return await this.repo.save(entity);
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.ConflictException)
                throw err;
            if (this.isDuplicateError(err))
                throw new common_1.ConflictException('Duplicate leave assignment detected');
            throw new common_1.InternalServerErrorException('Failed to create leave assignment');
        }
    }
    async findAll(query = {}) {
        try {
            const where = [];
            if (query.search) {
                const term = `%${query.search}%`;
                where.push({ notes: (0, typeorm_2.Like)(term) });
            }
            const baseWhere = {};
            if (query.employeeId)
                baseWhere.employeeId = query.employeeId;
            if (query.leaveTypeId)
                baseWhere.leaveTypeId = query.leaveTypeId;
            if (typeof query.isActive === 'boolean')
                baseWhere.isActive = query.isActive;
            if (query.periodStartFrom || query.periodStartTo) {
                const from = query.periodStartFrom ?? '0001-01-01';
                const to = query.periodStartTo ?? '9999-12-31';
                baseWhere.periodStart = (0, typeorm_2.Between)(from, to);
            }
            if (query.minBalance !== undefined || query.maxBalance !== undefined) {
                const min = this.toFixed2(query.minBalance ?? 0);
                const max = this.toFixed2(query.maxBalance ?? 99999);
                baseWhere.balance = (0, typeorm_2.Between)(min, max);
            }
            const orderBy = query.sortBy ?? 'createdAt';
            const orderDir = (query.sortOrder ?? 'DESC');
            const options = {
                where: where.length
                    ? where.map((w) => ({ ...w, ...baseWhere }))
                    : baseWhere,
                order: { [orderBy]: orderDir },
            };
            if (query.page && query.limit) {
                options.skip = (query.page - 1) * query.limit;
                options.take = query.limit;
            }
            return await this.repo.find(options);
        }
        catch (err) {
            throw new common_1.InternalServerErrorException('Failed to fetch leave assignments');
        }
    }
    async findOne(id) {
        try {
            const entity = await this.repo.findOne({ where: { id } });
            if (!entity)
                throw new common_1.NotFoundException('Leave assignment not found');
            return entity;
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to fetch leave assignment');
        }
    }
    async update(id, dto) {
        try {
            const current = await this.repo.findOne({ where: { id } });
            if (!current)
                throw new common_1.NotFoundException('Leave assignment not found');
            const periodStart = dto.periodStart ?? current.periodStart;
            const periodEnd = dto.periodEnd ?? current.periodEnd;
            this.validateRange(periodStart, periodEnd);
            if (dto.periodStart ||
                dto.periodEnd ||
                dto.employeeId ||
                dto.leaveTypeId) {
                const employeeId = dto.employeeId ?? current.employeeId;
                const leaveTypeId = dto.leaveTypeId ?? current.leaveTypeId;
                await this.ensureUniquePeriod(employeeId, leaveTypeId, periodStart, periodEnd, id);
            }
            const amounts = this.computeBalance({
                openingBalance: dto.openingBalance ?? Number(current.openingBalance),
                allocated: dto.allocated ?? Number(current.allocated),
                carriedForward: dto.carriedForward ?? Number(current.carriedForward),
                used: dto.used ?? Number(current.used),
                providedBalance: dto.balance,
            });
            const updated = await this.repo.preload({
                id,
                ...dto,
                periodStart,
                periodEnd,
                ...amounts,
            });
            if (!updated)
                throw new common_1.NotFoundException('Leave assignment not found');
            return await this.repo.save(updated);
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.NotFoundException ||
                err instanceof common_1.ConflictException)
                throw err;
            if (this.isDuplicateError(err))
                throw new common_1.ConflictException('Duplicate leave assignment detected');
            throw new common_1.InternalServerErrorException('Failed to update leave assignment');
        }
    }
    async remove(id) {
        try {
            const result = await this.repo.delete(id);
            if (!result.affected)
                throw new common_1.NotFoundException('Leave assignment not found');
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to delete leave assignment');
        }
    }
};
exports.LeaveAssignmentService = LeaveAssignmentService;
exports.LeaveAssignmentService = LeaveAssignmentService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(leave_assignment_entity_1.LeaveAssignment)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], LeaveAssignmentService);
//# sourceMappingURL=leave-assignment.service.js.map