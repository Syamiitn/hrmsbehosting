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
exports.CalendarService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const calendar_entity_1 = require("./entities/calendar.entity");
let CalendarService = class CalendarService {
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
    validateDates(fromStr, toStr) {
        const from = this.toDate(fromStr);
        if (!from || isNaN(from.getTime()))
            throw new common_1.BadRequestException('Invalid effectiveFrom');
        if (toStr) {
            const to = this.toDate(toStr);
            if (isNaN(to.getTime()))
                throw new common_1.BadRequestException('Invalid effectiveTo');
            if (to < from)
                throw new common_1.BadRequestException('effectiveTo cannot be before effectiveFrom');
        }
    }
    async ensureUniqueFields(dto, excludeId) {
        if (dto.name) {
            const existing = await this.repo.findOne({ where: { name: dto.name } });
            if (existing && existing.id !== excludeId) {
                throw new common_1.ConflictException('Calendar name already exists');
            }
        }
        if (dto.code) {
            const existing = await this.repo.findOne({ where: { code: dto.code } });
            if (existing && existing.id !== excludeId) {
                throw new common_1.ConflictException('Calendar code already exists');
            }
        }
    }
    async create(dto) {
        try {
            this.validateDates(dto.effectiveFrom, dto.effectiveTo);
            await this.ensureUniqueFields({ name: dto.name, code: dto.code });
            const entity = this.repo.create(dto);
            return await this.repo.save(entity);
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.ConflictException)
                throw err;
            if (this.isDuplicateError(err))
                throw new common_1.ConflictException('Duplicate calendar detected');
            throw new common_1.InternalServerErrorException('Failed to create calendar');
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
                where.push({ region: (0, typeorm_2.Like)(term) });
            }
            const baseWhere = {};
            if (query.timezone)
                baseWhere.timezone = query.timezone;
            if (query.country)
                baseWhere.country = query.country;
            if (query.region)
                baseWhere.region = query.region;
            if (typeof query.isDefault === 'boolean')
                baseWhere.isDefault = query.isDefault;
            if (typeof query.isActive === 'boolean')
                baseWhere.isActive = query.isActive;
            if (query.effectiveFromFrom || query.effectiveFromTo) {
                const from = query.effectiveFromFrom ?? '0001-01-01';
                const to = query.effectiveFromTo ?? '9999-12-31';
                baseWhere.effectiveFrom = (0, typeorm_2.Between)(from, to);
            }
            if (query.effectiveToFrom || query.effectiveToTo) {
                const from = query.effectiveToFrom ?? '0001-01-01';
                const to = query.effectiveToTo ?? '9999-12-31';
                baseWhere.effectiveTo = (0, typeorm_2.Between)(from, to);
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
            throw new common_1.InternalServerErrorException('Failed to fetch calendars');
        }
    }
    async findOne(id) {
        try {
            const entity = await this.repo.findOne({ where: { id } });
            if (!entity)
                throw new common_1.NotFoundException('Calendar not found');
            return entity;
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to fetch calendar');
        }
    }
    async update(id, dto) {
        try {
            const current = await this.repo.findOne({ where: { id } });
            if (!current)
                throw new common_1.NotFoundException('Calendar not found');
            const effectiveFrom = dto.effectiveFrom ?? current.effectiveFrom;
            const effectiveTo = dto.effectiveTo ?? current.effectiveTo ?? undefined;
            this.validateDates(effectiveFrom, effectiveTo);
            if (dto.name || dto.code) {
                await this.ensureUniqueFields({ name: dto.name, code: dto.code }, id);
            }
            const updated = await this.repo.preload({
                id,
                ...dto,
                effectiveFrom,
                effectiveTo: effectiveTo ?? current.effectiveTo,
            });
            if (!updated)
                throw new common_1.NotFoundException('Calendar not found');
            return await this.repo.save(updated);
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.NotFoundException ||
                err instanceof common_1.ConflictException)
                throw err;
            if (this.isDuplicateError(err))
                throw new common_1.ConflictException('Duplicate calendar detected');
            throw new common_1.InternalServerErrorException('Failed to update calendar');
        }
    }
    async remove(id) {
        try {
            const result = await this.repo.delete(id);
            if (!result.affected)
                throw new common_1.NotFoundException('Calendar not found');
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to delete calendar');
        }
    }
};
exports.CalendarService = CalendarService;
exports.CalendarService = CalendarService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(calendar_entity_1.Calendar)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], CalendarService);
//# sourceMappingURL=calendar.service.js.map