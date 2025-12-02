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
exports.DesignationService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const designation_entity_1 = require("./entities/designation.entity");
const organization_designation_mapping_service_1 = require("../mapping/organization-designation/organization-designation-mapping.service");
let DesignationService = class DesignationService {
    repo;
    orgDisgnMappingService;
    constructor(repo, orgDisgnMappingService) {
        this.repo = repo;
        this.orgDisgnMappingService = orgDisgnMappingService;
    }
    isDuplicateError(err) {
        return err?.code === 'ER_DUP_ENTRY' || err?.code === '23505';
    }
    async ensureUniqueFields(dto, excludeId) {
        if (dto.name) {
            const existing = await this.repo.findOne({ where: { name: dto.name } });
            if (existing && existing.id !== excludeId) {
                throw new common_1.ConflictException('Designation name already exists');
            }
        }
        if (dto.code) {
            const existing = await this.repo.findOne({ where: { code: dto.code } });
            if (existing && existing.id !== excludeId) {
                throw new common_1.ConflictException('Designation code already exists');
            }
        }
    }
    async create(dto) {
        try {
            await this.ensureUniqueFields({ name: dto.name, code: dto.code });
            const entity = this.repo.create({
                ...dto,
                level: dto.level ?? 1,
            });
            const designation = await this.repo.save(entity);
            const companies = dto.companies || [];
            const entries = companies
                .filter((c) => !!c.organizationId)
                .map((company) => ({
                organizationId: company.organizationId,
                designationId: designation['id'],
            }));
            await this.orgDisgnMappingService.bulkUpsert({ entries });
            return designation;
        }
        catch (err) {
            throw new common_1.InternalServerErrorException('Failed to create designation');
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
            }
            const baseWhere = {};
            if (query.departmentId)
                baseWhere.departmentId = query.departmentId;
            if (typeof query.isManagerial === 'boolean')
                baseWhere.isManagerial = query.isManagerial;
            if (typeof query.isActive === 'boolean')
                baseWhere.isActive = query.isActive;
            if (query.minLevel !== undefined || query.maxLevel !== undefined) {
                const min = query.minLevel ?? 1;
                const max = query.maxLevel ?? 10_000;
                baseWhere.level = (0, typeorm_2.Between)(min, max);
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
            throw new common_1.InternalServerErrorException('Failed to fetch designations');
        }
    }
    async findOne(id) {
        try {
            const entity = await this.repo.findOne({ where: { id } });
            if (!entity)
                throw new common_1.NotFoundException('Designation not found');
            return entity;
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to fetch designation');
        }
    }
    async update(id, dto) {
        try {
            if (dto.name || dto.code) {
                await this.ensureUniqueFields({ name: dto.name, code: dto.code }, id);
            }
            const updated = await this.repo.preload({ id, ...dto });
            if (!updated)
                throw new common_1.NotFoundException('Designation not found');
            const companies = dto.companies || [];
            const entries = companies
                .filter((c) => !!c.organizationId)
                .map((company) => ({
                organizationId: company.organizationId,
                designationId: updated.id,
            }));
            await this.orgDisgnMappingService.bulkUpsert({ entries });
            return await this.repo.save(updated);
        }
        catch (err) {
            if (this.isDuplicateError(err))
                throw new common_1.ConflictException('Duplicate designation detected');
            if (err instanceof common_1.NotFoundException || err instanceof common_1.ConflictException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to update designation');
        }
    }
    async remove(id) {
        try {
            const result = await this.repo.delete(id);
            if (!result.affected)
                throw new common_1.NotFoundException('Designation not found');
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to delete designation');
        }
    }
};
exports.DesignationService = DesignationService;
exports.DesignationService = DesignationService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(designation_entity_1.Designation)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        organization_designation_mapping_service_1.OrganizationDesignationMappingService])
], DesignationService);
//# sourceMappingURL=designation.service.js.map