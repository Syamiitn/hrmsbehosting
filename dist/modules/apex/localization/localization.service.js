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
exports.LocalizationService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const localization_entity_1 = require("./entities/localization.entity");
const organization_localization_mapping_service_1 = require("../mapping/organization-localization/organization-localization-mapping.service");
let LocalizationService = class LocalizationService {
    repo;
    orgJobMappingService;
    constructor(repo, orgJobMappingService) {
        this.repo = repo;
        this.orgJobMappingService = orgJobMappingService;
    }
    async ensureUniqueCountry(country, excludeId) {
        if (!country)
            return;
        const existing = await this.repo.findOne({ where: { country } });
        if (existing && existing.id !== excludeId) {
            throw new common_1.ConflictException('Localization for this country already exists');
        }
    }
    sanitizePayload(dto) {
        const sanitized = {};
        for (const [key, value] of Object.entries(dto)) {
            if (typeof value === 'string') {
                sanitized[key] = value.trim();
            }
            else {
                sanitized[key] = value;
            }
        }
        return sanitized;
    }
    async create(dto) {
        try {
            const sanitized = this.sanitizePayload(dto);
            await this.ensureUniqueCountry(sanitized.country);
            const entity = this.repo.create(sanitized);
            const localization = await this.repo.save(entity);
            const companies = dto.companies || [];
            const entries = companies
                .filter((c) => !!c.organizationId)
                .map((company) => ({
                organizationId: company.organizationId,
                localizationId: localization['id'],
            }));
            await this.orgJobMappingService.bulkUpsert({ entries });
            return localization;
        }
        catch (err) {
            throw err;
        }
    }
    async findAll(query = {}) {
        try {
            const baseWhere = {};
            const where = [];
            if (query.country)
                baseWhere.country = query.country;
            if (query.timezone)
                baseWhere.timezone = query.timezone;
            if (query.search) {
                const term = `%${query.search}%`;
                where.push({ country: (0, typeorm_2.Like)(term) });
                where.push({ currency: (0, typeorm_2.Like)(term) });
                where.push({ shiftTemplate: (0, typeorm_2.Like)(term) });
                where.push({ timezone: (0, typeorm_2.Like)(term) });
            }
            const sortColumn = query.sortBy ?? 'createdAt';
            const sortDirection = (query.sortOrder ?? 'DESC');
            const options = {
                where: where.length
                    ? where.map((condition) => ({ ...condition, ...baseWhere }))
                    : baseWhere,
                order: { [sortColumn]: sortDirection },
            };
            if (query.page && query.limit) {
                options.take = query.limit;
                options.skip = (query.page - 1) * query.limit;
            }
            return await this.repo.find(options);
        }
        catch (err) {
            throw err;
        }
    }
    async findOne(id) {
        try {
            const entity = await this.repo.findOne({ where: { id } });
            if (!entity) {
                throw new common_1.NotFoundException('Localization not found');
            }
            return entity;
        }
        catch (err) {
            throw err;
        }
    }
    async update(id, dto) {
        try {
            const sanitized = this.sanitizePayload(dto);
            if (sanitized.country) {
                await this.ensureUniqueCountry(sanitized.country, id);
            }
            const entity = await this.repo.preload({
                id,
                ...sanitized,
            });
            if (!entity) {
                throw new common_1.NotFoundException('Localization not found');
            }
            const companies = dto.companies || [];
            const entries = companies
                .filter((c) => !!c.organizationId)
                .map((company) => ({
                organizationId: company.organizationId,
                localizationId: entity['id'],
            }));
            await this.orgJobMappingService.bulkUpsert({ entries });
            return await this.repo.save(entity);
        }
        catch (err) {
            throw err;
        }
    }
    async remove(id) {
        try {
            const result = await this.repo.delete(id);
            if (!result.affected) {
                throw new common_1.NotFoundException('Localization not found');
            }
        }
        catch (err) {
            throw err;
        }
    }
};
exports.LocalizationService = LocalizationService;
exports.LocalizationService = LocalizationService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(localization_entity_1.Localization)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        organization_localization_mapping_service_1.OrganizationLocalizationMappingService])
], LocalizationService);
//# sourceMappingURL=localization.service.js.map