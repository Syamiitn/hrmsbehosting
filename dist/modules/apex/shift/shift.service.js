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
exports.ShiftService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const shift_entity_1 = require("./entities/shift.entity");
const organization_shift_mapping_service_1 = require("../mapping/organization-shift/organization-shift-mapping.service");
let ShiftService = class ShiftService {
    repo;
    OrganizationShiftMapping;
    constructor(repo, OrganizationShiftMapping) {
        this.repo = repo;
        this.OrganizationShiftMapping = OrganizationShiftMapping;
    }
    isDuplicateError(err) {
        return err?.code === 'ER_DUP_ENTRY' || err?.code === '23505';
    }
    parseTime(t) {
        if (!t)
            throw new common_1.BadRequestException('Time is required');
        const m = /^([0-1]\d|2[0-3]):([0-5]\d)(?::([0-5]\d))?$/.exec(t);
        if (!m)
            throw new common_1.BadRequestException('Invalid time format, expected HH:MM[:SS]');
        return {
            h: parseInt(m[1], 10),
            m: parseInt(m[2], 10),
            s: parseInt(m[3] || '0', 10),
        };
    }
    computeDurationMinutes(startTime, endTime, crossMidnight = false, breakMinutes = 0) {
        const a = this.parseTime(startTime);
        const b = this.parseTime(endTime);
        const start = a.h * 60 + a.m + Math.floor(a.s / 60);
        let end = b.h * 60 + b.m + Math.floor(b.s / 60);
        if (crossMidnight) {
            if (end <= start)
                end += 24 * 60;
        }
        else {
            if (end <= start)
                throw new common_1.BadRequestException('endTime must be after startTime unless crossMidnight is true');
        }
        const raw = end - start;
        if (breakMinutes < 0)
            throw new common_1.BadRequestException('breakMinutes cannot be negative');
        const total = raw - breakMinutes;
        if (total <= 0)
            throw new common_1.BadRequestException('Total minutes must be greater than zero after breaks');
        return total;
    }
    async ensureUniqueFields(dto, excludeId) {
        if (dto.name) {
            const existing = await this.repo.findOne({ where: { name: dto.name } });
            if (existing && existing.id !== excludeId) {
                throw new common_1.ConflictException('Shift name already exists');
            }
        }
        if (dto.code) {
            const existing = await this.repo.findOne({ where: { code: dto.code } });
            if (existing && existing.id !== excludeId) {
                throw new common_1.ConflictException('Shift code already exists');
            }
        }
    }
    async create(dto) {
        try {
            await this.ensureUniqueFields({ name: dto.name, code: dto.code });
            const totalMinutes = this.computeDurationMinutes(dto.startTime, dto.endTime, dto.crossMidnight ?? false, dto.breakMinutes ?? 0);
            const entity = this.repo.create({
                ...dto,
                totalMinutes,
            });
            const shift = await this.repo.save(entity);
            const companies = dto.companies || [];
            const entries = companies
                .filter((c) => !!c.organizationId)
                .map((company) => ({
                organizationId: company.organizationId,
                shiftId: shift['id'],
            }));
            await this.OrganizationShiftMapping.bulkUpsert({ entries });
            return shift;
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.ConflictException)
                throw err;
            if (this.isDuplicateError(err))
                throw new common_1.ConflictException('Duplicate shift detected');
            throw new common_1.InternalServerErrorException('Failed to create shift');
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
                where.push({ timezone: (0, typeorm_2.Like)(term) });
            }
            const baseWhere = {};
            if (query.timezone)
                baseWhere.timezone = query.timezone;
            if (typeof query.isActive === 'boolean')
                baseWhere.isActive = query.isActive;
            if (query.minTotalMinutes !== undefined ||
                query.maxTotalMinutes !== undefined) {
                const min = query.minTotalMinutes ?? 0;
                const max = query.maxTotalMinutes ?? 24 * 60;
                baseWhere.totalMinutes = (0, typeorm_2.Between)(min, max);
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
            throw new common_1.InternalServerErrorException('Failed to fetch shifts');
        }
    }
    async findOne(id) {
        try {
            const entity = await this.repo.findOne({ where: { id } });
            if (!entity)
                throw new common_1.NotFoundException('Shift not found');
            return entity;
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to fetch shift');
        }
    }
    async update(id, dto) {
        try {
            const current = await this.repo.findOne({ where: { id } });
            if (!current)
                throw new common_1.NotFoundException('Shift not found');
            if (dto.name || dto.code) {
                await this.ensureUniqueFields({ name: dto.name, code: dto.code }, id);
            }
            const startTime = dto.startTime ?? current.startTime;
            const endTime = dto.endTime ?? current.endTime;
            const crossMidnight = dto.crossMidnight ?? current.crossMidnight;
            const breakMinutes = dto.breakMinutes ?? current.breakMinutes;
            const totalMinutes = this.computeDurationMinutes(startTime, endTime, crossMidnight, breakMinutes);
            const updated = await this.repo.preload({
                id,
                ...dto,
                startTime,
                endTime,
                crossMidnight,
                breakMinutes,
                totalMinutes,
            });
            if (!updated)
                throw new common_1.NotFoundException('Shift not found');
            const companies = dto.companies || [];
            const entries = companies
                .filter((c) => !!c.organizationId)
                .map((company) => ({
                organizationId: company.organizationId,
                shiftId: updated.id,
            }));
            await this.OrganizationShiftMapping.bulkUpsert({ entries });
            return await this.repo.save(updated);
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.NotFoundException ||
                err instanceof common_1.ConflictException)
                throw err;
            if (this.isDuplicateError(err))
                throw new common_1.ConflictException('Duplicate shift detected');
            throw new common_1.InternalServerErrorException('Failed to update shift');
        }
    }
    async remove(id) {
        try {
            const result = await this.repo.delete(id);
            if (!result.affected)
                throw new common_1.NotFoundException('Shift not found');
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to delete shift');
        }
    }
};
exports.ShiftService = ShiftService;
exports.ShiftService = ShiftService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(shift_entity_1.Shift)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        organization_shift_mapping_service_1.OrganizationShiftMappingService])
], ShiftService);
//# sourceMappingURL=shift.service.js.map