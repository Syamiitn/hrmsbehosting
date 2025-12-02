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
exports.JobTypeService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const job_type_entity_1 = require("./entities/job-type.entity");
const organization_job_type_mapping_service_1 = require("../mapping/organization-job-type/organization-job-type-mapping.service");
let JobTypeService = class JobTypeService {
    repo;
    orgJobMappingService;
    constructor(repo, orgJobMappingService) {
        this.repo = repo;
        this.orgJobMappingService = orgJobMappingService;
    }
    async ensureUniqueCode(code, excludeId) {
        if (!code)
            return;
        const existing = await this.repo.findOne({ where: { code } });
        if (existing && existing.id !== excludeId) {
            throw new common_1.ConflictException('Job type code already exists');
        }
    }
    async create(dto) {
        try {
            await this.ensureUniqueCode(dto.code);
            const entity = this.repo.create(dto);
            const jobType = await this.repo.save(entity);
            const companies = dto.companies || [];
            const entries = companies
                .filter((c) => !!c.organizationId)
                .map((company) => ({
                organizationId: company.organizationId,
                jobTypeId: jobType['id'],
            }));
            await this.orgJobMappingService.bulkUpsert({ entries });
            return jobType;
        }
        catch (err) {
            throw err;
        }
    }
    async findAll(query = {}) {
        try {
            const where = [];
            const baseWhere = {};
            if (query.category)
                baseWhere.category = query.category;
            if (query.jobType)
                baseWhere.jobType = query.jobType;
            if (query.payrollType)
                baseWhere.payrollType = query.payrollType;
            if (query.status)
                baseWhere.status = query.status;
            if (query.search) {
                const term = `%${query.search}%`;
                where.push({ code: (0, typeorm_2.Like)(term) });
                where.push({ category: (0, typeorm_2.Like)(term) });
                where.push({ jobType: (0, typeorm_2.Like)(term) });
                where.push({ payrollType: (0, typeorm_2.Like)(term) });
                where.push({ example: (0, typeorm_2.Like)(term) });
                where.push({ companies: (0, typeorm_2.Like)(term) });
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
                throw new common_1.NotFoundException('Job type not found');
            }
            return entity;
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException) {
                throw err;
            }
            throw err;
        }
    }
    async update(id, dto) {
        try {
            if (dto.code) {
                await this.ensureUniqueCode(dto.code, id);
            }
            const entity = await this.repo.preload({ id, ...dto });
            if (!entity) {
                throw new common_1.NotFoundException('Job type not found');
            }
            const companies = dto.companies || [];
            const entries = companies
                .filter((c) => !!c.organizationId)
                .map((company) => ({
                organizationId: company.organizationId,
                jobTypeId: entity.id,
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
                throw new common_1.NotFoundException('Job type not found');
            }
        }
        catch (err) {
            throw err;
        }
    }
};
exports.JobTypeService = JobTypeService;
exports.JobTypeService = JobTypeService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(job_type_entity_1.JobType)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        organization_job_type_mapping_service_1.OrganizationJobTypeMappingService])
], JobTypeService);
//# sourceMappingURL=job-type.service.js.map