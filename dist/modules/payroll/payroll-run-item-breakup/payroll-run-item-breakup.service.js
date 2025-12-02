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
exports.PayrollRunItemBreakupService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const payroll_run_item_breakup_entity_1 = require("./entities/payroll-run-item-breakup.entity");
let PayrollRunItemBreakupService = class PayrollRunItemBreakupService {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    isDuplicateError(err) {
        return err?.code === 'ER_DUP_ENTRY' || err?.code === '23505';
    }
    toFixed2(n) {
        const v = Number.isFinite(n) ? n : 0;
        if (v < 0)
            throw new common_1.BadRequestException('amount cannot be negative');
        return (Math.round(v * 100) / 100).toFixed(2);
    }
    async ensureUnique(payrollRunItemId, type, componentName, excludeId) {
        const existing = await this.repo.findOne({
            where: { payrollRunItemId, type, componentName },
        });
        if (existing && existing.id !== excludeId) {
            throw new common_1.ConflictException('Component already exists for this item and type');
        }
    }
    async create(dto) {
        try {
            await this.ensureUnique(dto.payrollRunItemId, dto.type, dto.componentName);
            const entity = this.repo.create({
                ...dto,
                amount: this.toFixed2(dto.amount),
            });
            return await this.repo.save(entity);
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.ConflictException)
                throw err;
            if (this.isDuplicateError(err))
                throw new common_1.ConflictException('Duplicate breakup detected');
            throw new common_1.InternalServerErrorException('Failed to create payroll run item breakup');
        }
    }
    async findAll(query = {}) {
        try {
            const where = [];
            if (query.search) {
                const term = `%${query.search}%`;
                where.push({ componentName: (0, typeorm_2.Like)(term) });
                where.push({ notes: (0, typeorm_2.Like)(term) });
            }
            const baseWhere = {};
            if (query.payrollRunItemId)
                baseWhere.payrollRunItemId = query.payrollRunItemId;
            if (query.type)
                baseWhere.type = query.type;
            if (query.minAmount || query.maxAmount) {
                const min = typeof query.minAmount === 'number'
                    ? query.minAmount.toFixed(2)
                    : '0.00';
                const max = typeof query.maxAmount === 'number'
                    ? query.maxAmount.toFixed(2)
                    : '999999999999.99';
                baseWhere.amount = (0, typeorm_2.Between)(min, max);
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
            throw new common_1.InternalServerErrorException('Failed to fetch payroll run item breakups');
        }
    }
    async findOne(id) {
        try {
            const entity = await this.repo.findOne({ where: { id } });
            if (!entity)
                throw new common_1.NotFoundException('Payroll run item breakup not found');
            return entity;
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to fetch payroll run item breakup');
        }
    }
    async update(id, dto) {
        try {
            const current = await this.repo.findOne({ where: { id } });
            if (!current)
                throw new common_1.NotFoundException('Payroll run item breakup not found');
            const nextItemId = dto.payrollRunItemId ?? current.payrollRunItemId;
            const nextType = dto.type ?? current.type;
            const nextName = dto.componentName ?? current.componentName;
            if (dto.payrollRunItemId || dto.type || dto.componentName) {
                await this.ensureUnique(nextItemId, nextType, nextName, id);
            }
            const updated = await this.repo.preload({
                id,
                ...dto,
                amount: dto.amount !== undefined ? this.toFixed2(dto.amount) : current.amount,
            });
            if (!updated)
                throw new common_1.NotFoundException('Payroll run item breakup not found');
            return await this.repo.save(updated);
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.NotFoundException ||
                err instanceof common_1.ConflictException)
                throw err;
            if (this.isDuplicateError(err))
                throw new common_1.ConflictException('Duplicate breakup detected');
            throw new common_1.InternalServerErrorException('Failed to update payroll run item breakup');
        }
    }
    async remove(id) {
        try {
            const result = await this.repo.delete(id);
            if (!result.affected)
                throw new common_1.NotFoundException('Payroll run item breakup not found');
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to delete payroll run item breakup');
        }
    }
};
exports.PayrollRunItemBreakupService = PayrollRunItemBreakupService;
exports.PayrollRunItemBreakupService = PayrollRunItemBreakupService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(payroll_run_item_breakup_entity_1.PayrollRunItemBreakup)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], PayrollRunItemBreakupService);
//# sourceMappingURL=payroll-run-item-breakup.service.js.map