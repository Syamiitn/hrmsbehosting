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
exports.PolicyService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const policy_entity_1 = require("./entities/policy.entity");
const organization_policy_mapping_service_1 = require("../mapping/organization-policy/organization-policy-mapping.service");
let PolicyService = class PolicyService {
    repo;
    orgPolicyMappingService;
    constructor(repo, orgPolicyMappingService) {
        this.repo = repo;
        this.orgPolicyMappingService = orgPolicyMappingService;
    }
    async ensureUniqueCode(policyCode, excludeId) {
        const existing = await this.repo.findOne({ where: { policyCode } });
        if (existing && existing.id !== excludeId) {
            throw new common_1.ConflictException('policyCode already exists');
        }
    }
    toDate(value) {
        if (!value)
            return null;
        return value instanceof Date ? value : new Date(value);
    }
    validateRange(from, to) {
        if (!from && !to)
            return;
        const s = this.toDate(from);
        const e = this.toDate(to);
        if (s && isNaN(s.getTime()))
            throw new common_1.BadRequestException('Invalid effectiveFrom');
        if (e && isNaN(e.getTime()))
            throw new common_1.BadRequestException('Invalid effectiveTo');
        if (s && e && e < s)
            throw new common_1.BadRequestException('effectiveTo cannot be before effectiveFrom');
    }
    normalizeRoles(roles) {
        if (!roles)
            return roles;
        const clean = Array.from(new Set(roles.map((r) => String(r).trim()).filter(Boolean)));
        return clean.length ? clean : [];
    }
    async create(dto) {
        await this.ensureUniqueCode(dto.policyCode);
        this.validateRange(dto.effectiveFrom, dto.effectiveTo);
        const entity = this.repo.create({
            ...dto,
            visibleToRoles: this.normalizeRoles(dto.visibleToRoles),
        });
        const policy = await this.repo.save(entity);
        const companies = dto.companies || [];
        console.log(policy);
        console.log(policy['id']);
        const entries = companies
            .filter((c) => !!c.organizationId)
            .map((company) => ({
            organizationId: company.organizationId,
            policyId: policy['id'],
        }));
        await this.orgPolicyMappingService.bulkUpsert({ entries });
        return policy;
    }
    async findAll(query) {
        const qb = this.repo.createQueryBuilder('p');
        if (query.category)
            qb.andWhere('p.category = :category', { category: query.category });
        if (typeof query.isMandatory === 'boolean')
            qb.andWhere('p.isMandatory = :isMandatory', {
                isMandatory: query.isMandatory,
            });
        if (typeof query.isActive === 'boolean')
            qb.andWhere('p.isActive = :isActive', { isActive: query.isActive });
        if (query.search) {
            const term = `%${query.search}%`;
            qb.andWhere('(p.title LIKE :term OR p.policyCode LIKE :term OR p.description LIKE :term)', { term });
        }
        if (query.visibleToRole) {
            qb.andWhere('JSON_CONTAINS(p.visibleToRoles, JSON_QUOTE(:role), "$") = 1', { role: query.visibleToRole });
        }
        if (query.effectiveFromFrom || query.effectiveFromTo) {
            qb.andWhere('p.effectiveFrom BETWEEN :effFromA AND :effFromB', {
                effFromA: query.effectiveFromFrom ?? '0001-01-01',
                effFromB: query.effectiveFromTo ?? '9999-12-31',
            });
        }
        if (query.effectiveToFrom || query.effectiveToTo) {
            qb.andWhere('p.effectiveTo BETWEEN :effToA AND :effToB', {
                effToA: query.effectiveToFrom ?? '0001-01-01',
                effToB: query.effectiveToTo ?? '9999-12-31',
            });
        }
        const orderByField = query.sortBy ?? 'createdAt';
        const orderByDir = (query.sortOrder ?? 'DESC');
        qb.orderBy(`p.${orderByField}`, orderByDir);
        if (query.page && query.limit) {
            qb.skip((query.page - 1) * query.limit).take(query.limit);
        }
        return qb.getMany();
    }
    async findOne(id) {
        const entity = await this.repo.findOne({ where: { id } });
        if (!entity)
            throw new common_1.NotFoundException('Policy not found');
        return entity;
    }
    async update(id, dto) {
        if (dto.policyCode)
            await this.ensureUniqueCode(dto.policyCode, id);
        this.validateRange(dto.effectiveFrom, dto.effectiveTo);
        const entity = await this.repo.preload({
            id,
            ...dto,
            visibleToRoles: this.normalizeRoles(dto.visibleToRoles),
        });
        if (!entity)
            throw new common_1.NotFoundException('Policy not found');
        const policy = await this.repo.save(entity);
        const companies = dto.companies || [];
        const entries = companies
            .filter((c) => !!c.organizationId)
            .map((company) => ({
            organizationId: company.organizationId,
            policyId: policy['id'],
        }));
        await this.orgPolicyMappingService.bulkUpsert({ entries });
        return policy;
    }
    async remove(id) {
        const result = await this.repo.delete(id);
        if (!result.affected)
            throw new common_1.NotFoundException('Policy not found');
    }
};
exports.PolicyService = PolicyService;
exports.PolicyService = PolicyService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(policy_entity_1.Policy)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        organization_policy_mapping_service_1.OrganizationPolicyMappingService])
], PolicyService);
//# sourceMappingURL=policy.service.js.map