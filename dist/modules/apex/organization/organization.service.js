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
exports.OrganizationService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const organization_entity_1 = require("./entities/organization.entity");
let OrganizationService = class OrganizationService {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    async ensureUniqueCode(orgCode, excludeId) {
        const existing = await this.repo.findOne({ where: { orgCode } });
        if (existing && existing.id !== excludeId) {
            throw new common_1.ConflictException('orgCode already exists');
        }
    }
    async findExisting(id) {
        const entity = await this.repo.findOne({ where: { id } });
        if (!entity)
            throw new common_1.NotFoundException('Organization not found');
        return entity;
    }
    async assertGroupValid(groupId, selfId) {
        if (!groupId)
            return;
        if (selfId && groupId === selfId)
            throw new common_1.BadRequestException('groupId cannot equal organization id');
        const root = await this.findExisting(groupId);
        const visited = new Set([selfId ?? '']);
        let cursor = root;
        let safety = 0;
        while (cursor?.groupId && safety++ < 50) {
            if (visited.has(cursor.groupId)) {
                throw new common_1.BadRequestException('groupId creates a circular reference');
            }
            visited.add(cursor.groupId);
            cursor = await this.repo.findOne({ where: { id: cursor.groupId } });
        }
    }
    async create(dto) {
        await this.ensureUniqueCode(dto.orgCode);
        await this.assertGroupValid(dto.groupId ?? null);
        const entity = this.repo.create({
            ...dto,
        });
        return this.repo.save(entity);
    }
    async findAll(query) {
        const base = {};
        const where = [];
        if (query.groupId)
            base.groupId = query.groupId;
        if (typeof query.isActive === 'boolean')
            base.isActive = query.isActive;
        if (query.countryName)
            base.countryName = query.countryName;
        if (query.stateName)
            base.stateName = query.stateName;
        if (query.cityName)
            base.cityName = query.cityName;
        if (query.search) {
            const term = `%${query.search}%`;
            where.push({ orgName: (0, typeorm_2.Like)(term) });
            where.push({ orgCode: (0, typeorm_2.Like)(term) });
            where.push({ legalEntityName: (0, typeorm_2.Like)(term) });
            where.push({ domainName: (0, typeorm_2.Like)(term) });
            where.push({ industryType: (0, typeorm_2.Like)(term) });
            where.push({ cityName: (0, typeorm_2.Like)(term) });
        }
        const orderByField = query.sortBy ?? 'createdAt';
        const orderByDir = (query.sortOrder ?? 'DESC');
        const options = {
            where: where.length ? where.map((w) => ({ ...w, ...base })) : base,
            order: { [orderByField]: orderByDir },
        };
        if (query.page && query.limit) {
            options.skip = (query.page - 1) * query.limit;
            options.take = query.limit;
        }
        return this.repo.find(options);
    }
    async findOne(id) {
        return this.findExisting(id);
    }
    async update(id, dto) {
        const existing = await this.findExisting(id);
        const flattened = {
            ...existing,
            ...dto.orgInfo,
            ...dto.registration,
            ...dto.statutory,
            ...dto.documents?.required,
        };
        const entity = this.repo.merge(existing, flattened);
        return this.repo.save(entity);
    }
    async remove(id) {
        const result = await this.repo.delete(id);
        if (!result.affected)
            throw new common_1.NotFoundException('Organization not found');
    }
};
exports.OrganizationService = OrganizationService;
exports.OrganizationService = OrganizationService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(organization_entity_1.Organization)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], OrganizationService);
//# sourceMappingURL=organization.service.js.map