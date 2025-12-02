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
exports.HolidayService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const holiday_entity_1 = require("./entities/holiday.entity");
const organization_holiday_mapping_service_1 = require("../mapping/organization-holiday/organization-holiday-mapping.service");
let HolidayService = class HolidayService {
    repo;
    orgHolidayMappingService;
    constructor(repo, orgHolidayMappingService) {
        this.repo = repo;
        this.orgHolidayMappingService = orgHolidayMappingService;
    }
    isDuplicateError(err) {
        return err?.code === 'ER_DUP_ENTRY' || err?.code === '23505';
    }
    async ensureUnique(date, name, excludeId) {
        const existing = await this.repo.findOne({ where: { date, name } });
        if (existing && existing.id !== excludeId) {
            throw new common_1.ConflictException('A holiday with this name already exists on the given date');
        }
    }
    async create(dto) {
        try {
            await this.ensureUnique(dto.date, dto.name);
            const entity = this.repo.create({
                ...dto,
                type: dto.type ?? holiday_entity_1.HolidayType.PUBLIC,
            });
            const holiday = await this.repo.save(entity);
            const companies = dto.companies || [];
            const entries = companies
                .filter((c) => !!c.organizationId)
                .map((company) => ({
                organizationId: company.organizationId,
                holidayId: holiday['id'],
            }));
            await this.orgHolidayMappingService.bulkUpsert({ entries });
            return holiday;
        }
        catch (err) {
            if (this.isDuplicateError(err))
                throw new common_1.ConflictException('Duplicate holiday detected');
            if (err instanceof common_1.ConflictException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to create holiday');
        }
    }
    async findAll(query = {}) {
        try {
            const where = [];
            if (query.search) {
                const term = `%${query.search}%`;
                where.push({ name: (0, typeorm_2.Like)(term) });
                where.push({ description: (0, typeorm_2.Like)(term) });
                where.push({ city: (0, typeorm_2.Like)(term) });
                where.push({ state: (0, typeorm_2.Like)(term) });
            }
            const baseWhere = {};
            if (query.type)
                baseWhere.type = query.type;
            if (query.country)
                baseWhere.country = query.country;
            if (query.state)
                baseWhere.state = query.state;
            if (query.city)
                baseWhere.city = query.city;
            if (typeof query.isRecurring === 'boolean')
                baseWhere.isRecurring = query.isRecurring;
            if (typeof query.isActive === 'boolean')
                baseWhere.isActive = query.isActive;
            if (query.dateFrom || query.dateTo) {
                const from = query.dateFrom ?? '0001-01-01';
                const to = query.dateTo ?? '9999-12-31';
                baseWhere.date = (0, typeorm_2.Between)(from, to);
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
            throw new common_1.InternalServerErrorException('Failed to fetch holidays');
        }
    }
    async findOne(id) {
        try {
            const entity = await this.repo.findOne({ where: { id } });
            if (!entity)
                throw new common_1.NotFoundException('Holiday not found');
            return entity;
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to fetch holiday');
        }
    }
    async update(id, dto) {
        try {
            const current = await this.repo.findOne({ where: { id } });
            if (!current)
                throw new common_1.NotFoundException('Holiday not found');
            const date = dto.date ?? current.date;
            const name = dto.name ?? current.name;
            if (dto.date || dto.name) {
                await this.ensureUnique(date, name, id);
            }
            const updated = await this.repo.preload({
                id,
                ...dto,
                date,
                name,
            });
            if (!updated)
                throw new common_1.NotFoundException('Holiday not found');
            const companies = dto.companies || [];
            const entries = companies
                .filter((c) => !!c.organizationId)
                .map((company) => ({
                organizationId: company.organizationId,
                holidayId: updated.id,
            }));
            await this.orgHolidayMappingService.bulkUpsert({ entries });
            return await this.repo.save(updated);
        }
        catch (err) {
            if (this.isDuplicateError(err))
                throw new common_1.ConflictException('Duplicate holiday detected');
            if (err instanceof common_1.NotFoundException || err instanceof common_1.ConflictException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to update holiday');
        }
    }
    async remove(id) {
        try {
            const result = await this.repo.delete(id);
            if (!result.affected)
                throw new common_1.NotFoundException('Holiday not found');
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to delete holiday');
        }
    }
};
exports.HolidayService = HolidayService;
exports.HolidayService = HolidayService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(holiday_entity_1.Holiday)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        organization_holiday_mapping_service_1.OrganizationHolidayMappingService])
], HolidayService);
//# sourceMappingURL=holiday.service.js.map