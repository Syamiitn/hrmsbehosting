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
exports.LocationService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const location_entity_1 = require("./entities/location.entity");
let LocationService = class LocationService {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    isDuplicateError(err) {
        return err?.code === 'ER_DUP_ENTRY' || err?.code === '23505';
    }
    async ensureUniqueFields(dto, excludeId) {
        if (dto.name) {
            const existing = await this.repo.findOne({ where: { name: dto.name } });
            if (existing && existing.id !== excludeId) {
                throw new common_1.ConflictException('Location name already exists');
            }
        }
        if (dto.code) {
            const existing = await this.repo.findOne({ where: { code: dto.code } });
            if (existing && existing.id !== excludeId) {
                throw new common_1.ConflictException('Location code already exists');
            }
        }
    }
    async create(dto) {
        try {
            await this.ensureUniqueFields({ name: dto.name, code: dto.code });
            const entity = this.repo.create(dto);
            return await this.repo.save(entity);
        }
        catch (err) {
            if (this.isDuplicateError(err))
                throw new common_1.ConflictException('Duplicate location detected');
            if (err instanceof common_1.ConflictException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to create location');
        }
    }
    async findAll(query = {}) {
        try {
            const where = [];
            if (query.search) {
                const term = `%${query.search}%`;
                where.push({ name: (0, typeorm_2.Like)(term) });
                where.push({ code: (0, typeorm_2.Like)(term) });
                where.push({ city: (0, typeorm_2.Like)(term) });
                where.push({ state: (0, typeorm_2.Like)(term) });
            }
            const baseWhere = {};
            if (query.city)
                baseWhere.city = query.city;
            if (query.state)
                baseWhere.state = query.state;
            if (query.country)
                baseWhere.country = query.country;
            if (typeof query.isActive === 'boolean')
                baseWhere.isActive = query.isActive;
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
            throw new common_1.InternalServerErrorException('Failed to fetch locations');
        }
    }
    async findOne(id) {
        try {
            const entity = await this.repo.findOne({ where: { id } });
            if (!entity)
                throw new common_1.NotFoundException('Location not found');
            return entity;
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to fetch location');
        }
    }
    async update(id, dto) {
        try {
            if (dto.name || dto.code) {
                await this.ensureUniqueFields({ name: dto.name, code: dto.code }, id);
            }
            const updated = await this.repo.preload({ id, ...dto });
            if (!updated)
                throw new common_1.NotFoundException('Location not found');
            return await this.repo.save(updated);
        }
        catch (err) {
            if (this.isDuplicateError(err))
                throw new common_1.ConflictException('Duplicate location detected');
            if (err instanceof common_1.NotFoundException || err instanceof common_1.ConflictException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to update location');
        }
    }
    async remove(id) {
        try {
            const result = await this.repo.delete(id);
            if (!result.affected)
                throw new common_1.NotFoundException('Location not found');
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to delete location');
        }
    }
};
exports.LocationService = LocationService;
exports.LocationService = LocationService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(location_entity_1.Location)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], LocationService);
//# sourceMappingURL=location.service.js.map