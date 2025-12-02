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
exports.OrganizationSettingsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const organization_settings_entity_1 = require("./entities/organization-settings.entity");
const organization_entity_1 = require("../organization/entities/organization.entity");
let OrganizationSettingsService = class OrganizationSettingsService {
    repo;
    orgRepo;
    constructor(repo, orgRepo) {
        this.repo = repo;
        this.orgRepo = orgRepo;
    }
    toDate(value) {
        if (!value)
            return null;
        return value instanceof Date ? value : new Date(value);
    }
    validateFiscalRange(start, end) {
        if (!start && !end)
            return;
        const s = this.toDate(start);
        const e = this.toDate(end);
        if (s && isNaN(s.getTime()))
            throw new common_1.BadRequestException('Invalid fiscalYearStartDate');
        if (e && isNaN(e.getTime()))
            throw new common_1.BadRequestException('Invalid fiscalYearEndDate');
        if (s && e && e < s)
            throw new common_1.BadRequestException('fiscalYearEndDate cannot be before fiscalYearStartDate');
    }
    validateWorkingDays(csv) {
        if (!csv)
            return;
        const parts = csv.split(',');
        const valid = new Set(['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']);
        const seen = new Set();
        for (const p of parts) {
            if (!valid.has(p))
                throw new common_1.BadRequestException('Invalid working day code: ' + p);
            if (seen.has(p))
                throw new common_1.BadRequestException('Duplicate working day code: ' + p);
            seen.add(p);
        }
        if (parts.length > 7)
            throw new common_1.BadRequestException('Too many working day codes');
    }
    async ensureOrgExists(organizationId) {
        const org = await this.orgRepo.findOne({ where: { id: organizationId } });
        if (!org)
            throw new common_1.NotFoundException('Organization not found');
    }
    async create(dto) {
        await this.ensureOrgExists(dto.organizationId);
        const existing = await this.repo.findOne({
            where: { organizationId: dto.organizationId },
        });
        if (existing)
            throw new common_1.ConflictException('Settings already exist for this organization');
        this.validateWorkingDays(dto.workingDaysCsv);
        this.validateFiscalRange(dto.fiscalYearStartDate, dto.fiscalYearEndDate);
        const entity = this.repo.create({
            ...dto,
        });
        return this.repo.save(entity);
    }
    async findAll(query) {
        const base = {};
        if (query.organizationId)
            base.organizationId = query.organizationId;
        if (query.reportingCycle)
            base.reportingCycle = query.reportingCycle;
        if (query.updatedFrom || query.updatedTo) {
            const from = query.updatedFrom ?? '0001-01-01';
            const to = query.updatedTo ?? '9999-12-31';
            base.updatedAt = (0, typeorm_2.Between)(from, to);
        }
        const orderByField = query.sortBy ?? 'updatedAt';
        const orderByDir = (query.sortOrder ?? 'DESC');
        const options = { where: base, order: { [orderByField]: orderByDir } };
        if (query.page && query.limit) {
            options.skip = (query.page - 1) * query.limit;
            options.take = query.limit;
        }
        return this.repo.find(options);
    }
    async findOne(id) {
        const entity = await this.repo.findOne({ where: { id } });
        if (!entity)
            throw new common_1.NotFoundException('Organization settings not found');
        return entity;
    }
    async findByOrganizationId(organizationId) {
        const entity = await this.repo.findOne({ where: { organizationId } });
        if (!entity)
            throw new common_1.NotFoundException('Organization settings not found');
        return entity;
    }
    async update(id, dto) {
        if (dto.organizationId)
            await this.ensureOrgExists(dto.organizationId);
        this.validateWorkingDays(dto.workingDaysCsv);
        this.validateFiscalRange(dto.fiscalYearStartDate, dto.fiscalYearEndDate);
        const entity = await this.repo.preload({
            id,
            ...dto,
        });
        if (!entity)
            throw new common_1.NotFoundException('Organization settings not found');
        return this.repo.save(entity);
    }
    async upsertByOrganizationId(organizationId, dto) {
        await this.ensureOrgExists(organizationId);
        this.validateWorkingDays(dto.workingDaysCsv);
        this.validateFiscalRange(dto.fiscalYearStartDate, dto.fiscalYearEndDate);
        const existing = await this.repo.findOne({ where: { organizationId } });
        if (!existing) {
            const created = this.repo.create({
                organizationId,
                ...dto,
            });
            return this.repo.save(created);
        }
        const entity = await this.repo.preload({
            id: existing.id,
            organizationId,
            ...dto,
        });
        return this.repo.save(entity);
    }
    async remove(id) {
        const result = await this.repo.delete(id);
        if (!result.affected)
            throw new common_1.NotFoundException('Organization settings not found');
    }
};
exports.OrganizationSettingsService = OrganizationSettingsService;
exports.OrganizationSettingsService = OrganizationSettingsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(organization_settings_entity_1.OrganizationSettings)),
    __param(1, (0, typeorm_1.InjectRepository)(organization_entity_1.Organization)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], OrganizationSettingsService);
//# sourceMappingURL=organization-settings.service.js.map