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
exports.SalaryComponentService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const salary_component_entity_1 = require("./entities/salary-component.entity");
let SalaryComponentService = class SalaryComponentService {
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
            throw new common_1.BadRequestException('Amount/percentage cannot be negative');
        return (Math.round(v * 100) / 100).toFixed(2);
    }
    async ensureUniqueFields(dto, excludeId) {
        if (dto.name) {
            const existing = await this.repo.findOne({ where: { name: dto.name } });
            if (existing && existing.id !== excludeId) {
                throw new common_1.ConflictException('Salary component name already exists');
            }
        }
        if (dto.code) {
            const existing = await this.repo.findOne({ where: { code: dto.code } });
            if (existing && existing.id !== excludeId) {
                throw new common_1.ConflictException('Salary component code already exists');
            }
        }
    }
    validateByMethod(method, amount, percentage, formula) {
        switch (method) {
            case salary_component_entity_1.CalculationMethod.FIXED: {
                if (amount === undefined || amount === null) {
                    throw new common_1.BadRequestException('amount is required for FIXED calculation');
                }
                if (amount < 0)
                    throw new common_1.BadRequestException('amount cannot be negative');
                break;
            }
            case salary_component_entity_1.CalculationMethod.PERCENTAGE: {
                if (percentage === undefined || percentage === null) {
                    throw new common_1.BadRequestException('percentage is required for PERCENTAGE calculation');
                }
                if (percentage <= 0 || percentage > 100) {
                    throw new common_1.BadRequestException('percentage must be > 0 and <= 100');
                }
                break;
            }
            case salary_component_entity_1.CalculationMethod.FORMULA: {
                if (!formula || !formula.trim()) {
                    throw new common_1.BadRequestException('formula is required for FORMULA calculation');
                }
                break;
            }
        }
    }
    async create(dto) {
        try {
            await this.ensureUniqueFields({ name: dto.name, code: dto.code });
            const type = dto.type ?? salary_component_entity_1.SalaryComponentType.EARNING;
            const method = dto.calculationMethod ?? salary_component_entity_1.CalculationMethod.FIXED;
            this.validateByMethod(method, dto.amount, dto.percentage, dto.formula);
            const entity = this.repo.create({
                ...dto,
                type,
                calculationMethod: method,
                amount: this.toFixed2(dto.amount),
                percentage: this.toFixed2(dto.percentage),
            });
            return await this.repo.save(entity);
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.ConflictException)
                throw err;
            if (this.isDuplicateError(err))
                throw new common_1.ConflictException('Duplicate salary component detected');
            throw new common_1.InternalServerErrorException('Failed to create salary component');
        }
    }
    async findAll(query = {}) {
        try {
            const where = [];
            if (query.search) {
                const term = `%${query.search}%`;
                where.push({ name: (0, typeorm_2.Like)(term) });
                where.push({ code: (0, typeorm_2.Like)(term) });
                where.push({ description: (0, typeorm_2.Like)(term) });
                where.push({ dependsOnCodes: (0, typeorm_2.Like)(term) });
            }
            const baseWhere = {};
            if (query.type)
                baseWhere.type = query.type;
            if (query.calculationMethod)
                baseWhere.calculationMethod = query.calculationMethod;
            if (typeof query.taxable === 'boolean')
                baseWhere.taxable = query.taxable;
            if (typeof query.preTax === 'boolean')
                baseWhere.preTax = query.preTax;
            if (typeof query.isActive === 'boolean')
                baseWhere.isActive = query.isActive;
            if (query.minAmount !== undefined || query.maxAmount !== undefined) {
                const min = this.toFixed2(query.minAmount ?? 0);
                const max = this.toFixed2(query.maxAmount ?? 9999999999);
                baseWhere.amount = (0, typeorm_2.Between)(min, max);
            }
            if (query.minPercentage !== undefined ||
                query.maxPercentage !== undefined) {
                const min = this.toFixed2(query.minPercentage ?? 0);
                const max = this.toFixed2(query.maxPercentage ?? 100);
                baseWhere.percentage = (0, typeorm_2.Between)(min, max);
            }
            if (query.minSequence !== undefined || query.maxSequence !== undefined) {
                const min = query.minSequence ?? 0;
                const max = query.maxSequence ?? 1000000;
                baseWhere.sequence = (0, typeorm_2.Between)(min, max);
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
            throw new common_1.InternalServerErrorException('Failed to fetch salary components');
        }
    }
    async findOne(id) {
        try {
            const entity = await this.repo.findOne({ where: { id } });
            if (!entity)
                throw new common_1.NotFoundException('Salary component not found');
            return entity;
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to fetch salary component');
        }
    }
    async update(id, dto) {
        try {
            const current = await this.repo.findOne({ where: { id } });
            if (!current)
                throw new common_1.NotFoundException('Salary component not found');
            const method = dto.calculationMethod ?? current.calculationMethod;
            const amount = dto.amount ?? Number(current.amount);
            const percentage = dto.percentage ?? Number(current.percentage);
            const formula = dto.formula ?? current.formula ?? undefined;
            this.validateByMethod(method, amount, percentage, formula);
            if (dto.name || dto.code) {
                await this.ensureUniqueFields({ name: dto.name, code: dto.code }, id);
            }
            const updated = await this.repo.preload({
                id,
                ...dto,
                calculationMethod: method,
                amount: dto.amount !== undefined ? this.toFixed2(dto.amount) : undefined,
                percentage: dto.percentage !== undefined
                    ? this.toFixed2(dto.percentage)
                    : undefined,
            });
            if (!updated)
                throw new common_1.NotFoundException('Salary component not found');
            return await this.repo.save(updated);
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.NotFoundException ||
                err instanceof common_1.ConflictException)
                throw err;
            if (this.isDuplicateError(err))
                throw new common_1.ConflictException('Duplicate salary component detected');
            throw new common_1.InternalServerErrorException('Failed to update salary component');
        }
    }
    async remove(id) {
        try {
            const result = await this.repo.delete(id);
            if (!result.affected)
                throw new common_1.NotFoundException('Salary component not found');
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to delete salary component');
        }
    }
};
exports.SalaryComponentService = SalaryComponentService;
exports.SalaryComponentService = SalaryComponentService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(salary_component_entity_1.SalaryComponent)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], SalaryComponentService);
//# sourceMappingURL=salary-component.service.js.map