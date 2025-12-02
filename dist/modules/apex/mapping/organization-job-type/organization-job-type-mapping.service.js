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
exports.OrganizationJobTypeMappingService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const organization_job_type_mapping_entity_1 = require("./entities/organization-job-type-mapping.entity");
const organization_job_type_mapping_helper_1 = require("./helpers/organization-job-type-mapping.helper");
let OrganizationJobTypeMappingService = class OrganizationJobTypeMappingService {
    repo;
    helper;
    constructor(repo) {
        this.repo = repo;
        this.helper = new organization_job_type_mapping_helper_1.OrganizationJobTypeMappingHelper(this.repo);
    }
    async create(dto) {
        try {
            const sanitized = this.helper.sanitizePayload(dto);
            await this.helper.ensureUniquePair(sanitized.organizationId, sanitized.jobTypeId);
            const entity = this.repo.create(sanitized);
            return await this.repo.save(entity);
        }
        catch (err) {
            throw err;
        }
    }
    async findAll(query = {}) {
        try {
            const where = {};
            if (query.organizationId)
                where.organizationId = query.organizationId;
            if (query.jobTypeId)
                where.jobTypeId = query.jobTypeId;
            if (typeof query.isActive === 'boolean')
                where.isActive = query.isActive;
            if (query.createdByUserId)
                where.createdByUserId = query.createdByUserId;
            const sortBy = query.sortBy ?? 'createdAt';
            const sortOrder = (query.sortOrder ?? 'DESC');
            const options = {
                where,
                order: { [sortBy]: sortOrder },
                relations: {
                    organization: true,
                    jobType: true,
                    createdByUser: true,
                },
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
            const entity = await this.repo.findOne({
                where: { id },
                relations: {
                    organization: true,
                    jobType: true,
                    createdByUser: true,
                },
            });
            if (!entity) {
                throw new common_1.NotFoundException('Mapping not found');
            }
            return entity;
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw err;
        }
    }
    async update(id, dto) {
        try {
            const sanitized = this.helper.sanitizePayload(dto);
            if (sanitized.organizationId && sanitized.jobTypeId) {
                await this.helper.ensureUniquePair(sanitized.organizationId, sanitized.jobTypeId, id);
            }
            const entity = await this.repo.preload({ id, ...sanitized });
            if (!entity) {
                throw new common_1.NotFoundException('Mapping not found');
            }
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
                throw new common_1.NotFoundException('Mapping not found');
            }
        }
        catch (err) {
            throw err;
        }
    }
    async bulkUpsert(dto) {
        return await this.repo.manager.transaction(async (manager) => {
            const upserts = [];
            const pairSet = new Set();
            const sanitizedEntries = dto.entries.map((e) => this.helper.sanitizePayload(e));
            const jobTypeIds = Array.from(new Set(sanitizedEntries.map((e) => e.jobTypeId)));
            const existingMappings = await manager.find(organization_job_type_mapping_entity_1.OrganizationJobTypeMapping, {
                where: { jobTypeId: (0, typeorm_2.In)(jobTypeIds) },
            });
            const existingMap = new Map();
            for (const em of existingMappings) {
                const key = `${em.organizationId}:${em.jobTypeId}`;
                existingMap.set(key, em);
            }
            for (const entry of sanitizedEntries) {
                const key = `${entry.organizationId}:${entry.jobTypeId}`;
                if (pairSet.has(key)) {
                    throw new common_1.ConflictException('Duplicate organization & job type combination in payload');
                }
                pairSet.add(key);
                const existing = existingMap.get(key);
                if (existing) {
                    existingMap.delete(key);
                    const merged = manager.merge(organization_job_type_mapping_entity_1.OrganizationJobTypeMapping, existing, { ...entry, isActive: true });
                    upserts.push(await manager.save(merged));
                }
                else {
                    await this.helper.ensureUniquePair(entry.organizationId, entry.jobTypeId);
                    const entity = manager.create(organization_job_type_mapping_entity_1.OrganizationJobTypeMapping, { ...entry, isActive: true });
                    upserts.push(await manager.save(entity));
                }
            }
            for (const leftover of existingMap.values()) {
                leftover.isActive = false;
                upserts.push(await manager.save(leftover));
            }
            return upserts;
        });
    }
};
exports.OrganizationJobTypeMappingService = OrganizationJobTypeMappingService;
exports.OrganizationJobTypeMappingService = OrganizationJobTypeMappingService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(organization_job_type_mapping_entity_1.OrganizationJobTypeMapping)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], OrganizationJobTypeMappingService);
//# sourceMappingURL=organization-job-type-mapping.service.js.map