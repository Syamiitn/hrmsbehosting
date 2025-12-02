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
exports.PayrollRunService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const payroll_run_entity_1 = require("./entities/payroll-run.entity");
let PayrollRunService = class PayrollRunService {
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
    validateDates(periodStart, periodEnd, payDate) {
        const start = this.toDate(periodStart);
        const end = this.toDate(periodEnd);
        const pay = this.toDate(payDate);
        if (!start || !end || isNaN(start.getTime()) || isNaN(end.getTime())) {
            throw new common_1.BadRequestException('Invalid periodStart or periodEnd');
        }
        if (end < start)
            throw new common_1.BadRequestException('periodEnd cannot be before periodStart');
        if (pay && pay < end)
            throw new common_1.BadRequestException('payDate cannot be before periodEnd');
    }
    async ensureUniquePeriod(periodStart, periodEnd, excludeId) {
        const existing = await this.repo.findOne({
            where: { periodStart, periodEnd },
        });
        if (existing && existing.id !== excludeId) {
            throw new common_1.ConflictException('A payroll run already exists for this period');
        }
    }
    async ensureUniqueCode(code, excludeId) {
        if (!code)
            return;
        const existing = await this.repo.findOne({ where: { code } });
        if (existing && existing.id !== excludeId) {
            throw new common_1.ConflictException('Payroll run code already exists');
        }
    }
    async create(dto) {
        try {
            this.validateDates(dto.periodStart, dto.periodEnd, dto.payDate);
            await this.ensureUniquePeriod(dto.periodStart, dto.periodEnd);
            await this.ensureUniqueCode(dto.code);
            const status = dto.status ?? payroll_run_entity_1.PayrollRunStatus.DRAFT;
            let payDate = dto.payDate;
            if (status === payroll_run_entity_1.PayrollRunStatus.PAID && !payDate) {
                payDate = this.ymd(new Date());
            }
            const entity = this.repo.create({
                ...dto,
                status,
                payDate,
            });
            return await this.repo.save(entity);
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.ConflictException)
                throw err;
            if (this.isDuplicateError(err)) {
                throw new common_1.ConflictException('Duplicate payroll run detected');
            }
            throw new common_1.InternalServerErrorException('Failed to create payroll run');
        }
    }
    async findAll(query = {}) {
        try {
            const where = [];
            if (query.search) {
                const term = `%${query.search}%`;
                where.push({ notes: (0, typeorm_2.Like)(term) });
                where.push({ code: (0, typeorm_2.Like)(term) });
            }
            const baseWhere = {};
            if (query.status)
                baseWhere.status = query.status;
            if (query.code)
                baseWhere.code = query.code;
            if (query.periodStartFrom || query.periodStartTo) {
                const from = query.periodStartFrom ?? '0001-01-01';
                const to = query.periodStartTo ?? '9999-12-31';
                baseWhere.periodStart = (0, typeorm_2.Between)(from, to);
            }
            if (query.payDateFrom || query.payDateTo) {
                const from = query.payDateFrom ?? '0001-01-01';
                const to = query.payDateTo ?? '9999-12-31';
                baseWhere.payDate = (0, typeorm_2.Between)(from, to);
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
            throw new common_1.InternalServerErrorException('Failed to fetch payroll runs');
        }
    }
    async findOne(id) {
        try {
            const entity = await this.repo.findOne({ where: { id } });
            if (!entity)
                throw new common_1.NotFoundException('Payroll run not found');
            return entity;
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to fetch payroll run');
        }
    }
    async update(id, dto) {
        try {
            const current = await this.repo.findOne({ where: { id } });
            if (!current)
                throw new common_1.NotFoundException('Payroll run not found');
            const periodStart = dto.periodStart ?? current.periodStart;
            const periodEnd = dto.periodEnd ?? current.periodEnd;
            const payDate = dto.payDate ?? current.payDate ?? undefined;
            this.validateDates(periodStart, periodEnd, payDate);
            if (dto.periodStart || dto.periodEnd) {
                await this.ensureUniquePeriod(periodStart, periodEnd, id);
            }
            if (dto.code) {
                await this.ensureUniqueCode(dto.code, id);
            }
            const nextStatus = dto.status ?? current.status;
            let nextPayDate = payDate;
            if (nextStatus === payroll_run_entity_1.PayrollRunStatus.PAID && !nextPayDate) {
                nextPayDate = this.ymd(new Date());
            }
            const updated = await this.repo.preload({
                id,
                ...dto,
                periodStart,
                periodEnd,
                payDate: nextPayDate,
                status: nextStatus,
            });
            if (!updated)
                throw new common_1.NotFoundException('Payroll run not found');
            return await this.repo.save(updated);
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.NotFoundException ||
                err instanceof common_1.ConflictException)
                throw err;
            if (this.isDuplicateError(err))
                throw new common_1.ConflictException('Duplicate payroll run detected');
            throw new common_1.InternalServerErrorException('Failed to update payroll run');
        }
    }
    async remove(id) {
        try {
            const result = await this.repo.delete(id);
            if (!result.affected)
                throw new common_1.NotFoundException('Payroll run not found');
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to delete payroll run');
        }
    }
};
exports.PayrollRunService = PayrollRunService;
exports.PayrollRunService = PayrollRunService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(payroll_run_entity_1.PayrollRun)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], PayrollRunService);
//# sourceMappingURL=payroll-run.service.js.map