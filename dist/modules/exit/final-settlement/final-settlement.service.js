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
exports.FinalSettlementService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const final_settlement_entity_1 = require("./entities/final-settlement.entity");
let FinalSettlementService = class FinalSettlementService {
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
            throw new common_1.BadRequestException('Amount values cannot be negative');
        return (Math.round(v * 100) / 100).toFixed(2);
    }
    computeAmounts(input) {
        const salaryDue = Number(input.salaryDue ?? 0);
        const leaveEncashment = Number(input.leaveEncashment ?? 0);
        const gratuity = Number(input.gratuity ?? 0);
        const bonus = Number(input.bonus ?? 0);
        const otherEarnings = Number(input.otherEarnings ?? 0);
        const statutoryDeductions = Number(input.statutoryDeductions ?? 0);
        const otherDeductions = Number(input.otherDeductions ?? 0);
        if ([
            salaryDue,
            leaveEncashment,
            gratuity,
            bonus,
            otherEarnings,
            statutoryDeductions,
            otherDeductions,
        ].some((n) => n < 0)) {
            throw new common_1.BadRequestException('Amounts cannot be negative');
        }
        const gross = input.totalEarnings ??
            salaryDue + leaveEncashment + gratuity + bonus + otherEarnings;
        const ded = input.totalDeductions ?? statutoryDeductions + otherDeductions;
        const net = input.netPayable ?? gross - ded;
        if (gross < 0 || ded < 0 || net < 0) {
            throw new common_1.BadRequestException('Computed totals cannot be negative');
        }
        return {
            salaryDue: this.toFixed2(salaryDue),
            leaveEncashment: this.toFixed2(leaveEncashment),
            gratuity: this.toFixed2(gratuity),
            bonus: this.toFixed2(bonus),
            otherEarnings: this.toFixed2(otherEarnings),
            statutoryDeductions: this.toFixed2(statutoryDeductions),
            otherDeductions: this.toFixed2(otherDeductions),
            totalEarnings: this.toFixed2(gross),
            totalDeductions: this.toFixed2(ded),
            netPayable: this.toFixed2(net),
        };
    }
    async ensureUniqueReference(referenceCode, excludeId) {
        if (!referenceCode)
            return;
        const existing = await this.repo.findOne({ where: { referenceCode } });
        if (existing && existing.id !== excludeId) {
            throw new common_1.ConflictException('Final settlement referenceCode already exists');
        }
    }
    async ensureNoOpenForEmployee(employeeId, status, excludeId) {
        if (status === final_settlement_entity_1.FinalSettlementStatus.CANCELED)
            return;
        const qb = this.repo
            .createQueryBuilder('fs')
            .where('fs.employeeId = :employeeId', { employeeId })
            .andWhere('fs.status != :canceled', {
            canceled: final_settlement_entity_1.FinalSettlementStatus.CANCELED,
        });
        if (excludeId)
            qb.andWhere('fs.id != :excludeId', { excludeId });
        const conflict = await qb.getOne();
        if (conflict)
            throw new common_1.ConflictException('An active final settlement already exists for this employee');
    }
    async create(dto) {
        try {
            const status = dto.status ?? final_settlement_entity_1.FinalSettlementStatus.DRAFT;
            await this.ensureUniqueReference(dto.referenceCode);
            await this.ensureNoOpenForEmployee(dto.employeeId, status);
            const amounts = this.computeAmounts(dto);
            let settlementDate = dto.settlementDate;
            if (status === final_settlement_entity_1.FinalSettlementStatus.PAID && !settlementDate) {
                settlementDate = new Date().toISOString().slice(0, 10);
            }
            const entity = this.repo.create({
                ...dto,
                ...amounts,
                status,
                settlementDate,
            });
            return await this.repo.save(entity);
        }
        catch (err) {
            if (this.isDuplicateError(err))
                throw new common_1.ConflictException('Duplicate final settlement detected');
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.ConflictException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to create final settlement');
        }
    }
    async findAll(query = {}) {
        try {
            const where = [];
            if (query.search) {
                const term = `%${query.search}%`;
                where.push({ referenceCode: (0, typeorm_2.Like)(term) });
                where.push({ remarks: (0, typeorm_2.Like)(term) });
            }
            const baseWhere = {};
            if (query.employeeId)
                baseWhere.employeeId = query.employeeId;
            if (query.status)
                baseWhere.status = query.status;
            if (query.lastWorkingFrom || query.lastWorkingTo) {
                const from = query.lastWorkingFrom ?? '0001-01-01';
                const to = query.lastWorkingTo ?? '9999-12-31';
                baseWhere.lastWorkingDate = (0, typeorm_2.Between)(from, to);
            }
            if (query.settlementFrom || query.settlementTo) {
                const from = query.settlementFrom ?? '0001-01-01';
                const to = query.settlementTo ?? '9999-12-31';
                baseWhere.settlementDate = (0, typeorm_2.Between)(from, to);
            }
            if (query.minNet !== undefined || query.maxNet !== undefined) {
                const min = this.toFixed2(query.minNet ?? 0);
                const max = this.toFixed2(query.maxNet ?? 999999999999.99);
                baseWhere.netPayable = (0, typeorm_2.Between)(min, max);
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
            throw new common_1.InternalServerErrorException('Failed to fetch final settlements');
        }
    }
    async findOne(id) {
        try {
            const entity = await this.repo.findOne({ where: { id } });
            if (!entity)
                throw new common_1.NotFoundException('Final settlement not found');
            return entity;
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to fetch final settlement');
        }
    }
    async update(id, dto) {
        try {
            const current = await this.repo.findOne({ where: { id } });
            if (!current)
                throw new common_1.NotFoundException('Final settlement not found');
            const nextStatus = dto.status ?? current.status;
            await this.ensureUniqueReference(dto.referenceCode, id);
            await this.ensureNoOpenForEmployee(current.employeeId, nextStatus, id);
            const amounts = this.computeAmounts({
                salaryDue: dto.salaryDue ?? Number(current.salaryDue),
                leaveEncashment: dto.leaveEncashment ?? Number(current.leaveEncashment),
                gratuity: dto.gratuity ?? Number(current.gratuity),
                bonus: dto.bonus ?? Number(current.bonus),
                otherEarnings: dto.otherEarnings ?? Number(current.otherEarnings),
                statutoryDeductions: dto.statutoryDeductions ?? Number(current.statutoryDeductions),
                otherDeductions: dto.otherDeductions ?? Number(current.otherDeductions),
                totalEarnings: dto.totalEarnings,
                totalDeductions: dto.totalDeductions,
                netPayable: dto.netPayable,
            });
            let settlementDate = dto.settlementDate ?? current.settlementDate ?? undefined;
            if (nextStatus === final_settlement_entity_1.FinalSettlementStatus.PAID && !settlementDate) {
                settlementDate = new Date().toISOString().slice(0, 10);
            }
            const updated = await this.repo.preload({
                id,
                ...dto,
                ...amounts,
                status: nextStatus,
                settlementDate,
            });
            if (!updated)
                throw new common_1.NotFoundException('Final settlement not found');
            return await this.repo.save(updated);
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.NotFoundException ||
                err instanceof common_1.ConflictException)
                throw err;
            if (this.isDuplicateError(err))
                throw new common_1.ConflictException('Duplicate final settlement detected');
            throw new common_1.InternalServerErrorException('Failed to update final settlement');
        }
    }
    async remove(id) {
        try {
            const result = await this.repo.delete(id);
            if (!result.affected)
                throw new common_1.NotFoundException('Final settlement not found');
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to delete final settlement');
        }
    }
};
exports.FinalSettlementService = FinalSettlementService;
exports.FinalSettlementService = FinalSettlementService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(final_settlement_entity_1.FinalSettlement)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], FinalSettlementService);
//# sourceMappingURL=final-settlement.service.js.map