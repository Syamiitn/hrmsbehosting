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
exports.PayrollRunItemService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const payroll_run_item_entity_1 = require("./entities/payroll-run-item.entity");
let PayrollRunItemService = class PayrollRunItemService {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    isDuplicateError(err) {
        return err?.code === 'ER_DUP_ENTRY' || err?.code === '23505';
    }
    toFixed2(n) {
        const v = Number.isFinite(n) ? n : 0;
        return (Math.round(v * 100) / 100).toFixed(2);
    }
    computeAmounts(input) {
        const basic = Number.isFinite(input.basicPay)
            ? input.basicPay
            : 0;
        const allow = Number.isFinite(input.allowances)
            ? input.allowances
            : 0;
        const ded = Number.isFinite(input.deductions)
            ? input.deductions
            : 0;
        if (basic < 0 || allow < 0 || ded < 0) {
            throw new common_1.BadRequestException('Amount values cannot be negative');
        }
        const gross = input.grossPay ?? basic + allow;
        const net = input.netPay ?? gross - ded;
        if (gross < 0 || net < 0) {
            throw new common_1.BadRequestException('Computed amounts cannot be negative');
        }
        return {
            basicPay: this.toFixed2(basic),
            allowances: this.toFixed2(allow),
            deductions: this.toFixed2(ded),
            grossPay: this.toFixed2(gross),
            netPay: this.toFixed2(net),
        };
    }
    async ensureUnique(runId, employeeId, excludeId) {
        const existing = await this.repo.findOne({
            where: { payrollRunId: runId, employeeId },
        });
        if (existing && existing.id !== excludeId) {
            throw new common_1.ConflictException('Payroll run item already exists for this employee in the run');
        }
    }
    async create(dto) {
        try {
            await this.ensureUnique(dto.payrollRunId, dto.employeeId);
            const amounts = this.computeAmounts(dto);
            const status = dto.status ?? payroll_run_item_entity_1.PayrollRunItemStatus.DRAFT;
            const entity = this.repo.create({
                ...dto,
                ...amounts,
                status,
            });
            return await this.repo.save(entity);
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.ConflictException)
                throw err;
            if (this.isDuplicateError(err))
                throw new common_1.ConflictException('Duplicate payroll run item detected');
            throw new common_1.InternalServerErrorException('Failed to create payroll run item');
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
            if (query.payrollRunId)
                baseWhere.payrollRunId = query.payrollRunId;
            if (query.employeeId)
                baseWhere.employeeId = query.employeeId;
            if (query.status)
                baseWhere.status = query.status;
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
            throw new common_1.InternalServerErrorException('Failed to fetch payroll run items');
        }
    }
    async findOne(id) {
        try {
            const entity = await this.repo.findOne({ where: { id } });
            if (!entity)
                throw new common_1.NotFoundException('Payroll run item not found');
            return entity;
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to fetch payroll run item');
        }
    }
    async update(id, dto) {
        try {
            const current = await this.repo.findOne({ where: { id } });
            if (!current)
                throw new common_1.NotFoundException('Payroll run item not found');
            if (dto.payrollRunId || dto.employeeId) {
                const runId = dto.payrollRunId ?? current.payrollRunId;
                const employeeId = dto.employeeId ?? current.employeeId;
                await this.ensureUnique(runId, employeeId, id);
            }
            const amounts = this.computeAmounts({
                basicPay: dto.basicPay ?? Number(current.basicPay),
                allowances: dto.allowances ?? Number(current.allowances),
                deductions: dto.deductions ?? Number(current.deductions),
                grossPay: dto.grossPay ?? Number(current.grossPay),
                netPay: dto.netPay ?? Number(current.netPay),
            });
            const updated = await this.repo.preload({
                id,
                ...dto,
                ...amounts,
            });
            if (!updated)
                throw new common_1.NotFoundException('Payroll run item not found');
            return await this.repo.save(updated);
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.NotFoundException ||
                err instanceof common_1.ConflictException)
                throw err;
            if (this.isDuplicateError(err))
                throw new common_1.ConflictException('Duplicate payroll run item detected');
            throw new common_1.InternalServerErrorException('Failed to update payroll run item');
        }
    }
    async remove(id) {
        try {
            const result = await this.repo.delete(id);
            if (!result.affected)
                throw new common_1.NotFoundException('Payroll run item not found');
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to delete payroll run item');
        }
    }
};
exports.PayrollRunItemService = PayrollRunItemService;
exports.PayrollRunItemService = PayrollRunItemService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(payroll_run_item_entity_1.PayrollRunItem)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], PayrollRunItemService);
//# sourceMappingURL=payroll-run-item.service.js.map