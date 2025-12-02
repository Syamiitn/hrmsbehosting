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
exports.SeparationCategoryService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const separation_category_entity_1 = require("./entities/separation-category.entity");
let SeparationCategoryService = class SeparationCategoryService {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    async ensureUniqueCode(code, excludeId) {
        const existing = await this.repo.findOne({ where: { code } });
        if (existing && existing.id !== excludeId) {
            throw new common_1.ConflictException('Category code already exists');
        }
    }
    async create(dto) {
        await this.ensureUniqueCode(dto.code);
        const entity = this.repo.create({
            ...dto,
        });
        return this.repo.save(entity);
    }
    async findAll(query) {
        const base = {};
        const where = [];
        if (typeof query.isActive === 'boolean')
            base.isActive = query.isActive;
        if (query.search) {
            const term = `%${query.search}%`;
            where.push({ label: (0, typeorm_2.Like)(term) });
            where.push({ code: (0, typeorm_2.Like)(term) });
            where.push({ description: (0, typeorm_2.Like)(term) });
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
        const entity = await this.repo.findOne({ where: { id } });
        if (!entity)
            throw new common_1.NotFoundException('Separation category not found');
        return entity;
    }
    async update(id, dto) {
        if (dto.code)
            await this.ensureUniqueCode(dto.code, id);
        const entity = await this.repo.preload({
            id,
            ...dto,
        });
        if (!entity)
            throw new common_1.NotFoundException('Separation category not found');
        return this.repo.save(entity);
    }
    async remove(id) {
        const result = await this.repo.delete(id);
        if (!result.affected)
            throw new common_1.NotFoundException('Separation category not found');
    }
};
exports.SeparationCategoryService = SeparationCategoryService;
exports.SeparationCategoryService = SeparationCategoryService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(separation_category_entity_1.SeparationCategory)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], SeparationCategoryService);
//# sourceMappingURL=separation-category.service.js.map