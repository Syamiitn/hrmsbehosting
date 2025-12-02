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
exports.AssetService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const asset_entity_1 = require("./entities/asset.entity");
let AssetService = class AssetService {
    assetRepository;
    constructor(assetRepository) {
        this.assetRepository = assetRepository;
    }
    async ensureUnique(dto, idToExclude) {
        if (dto.assetTag) {
            const exists = await this.assetRepository.findOne({
                where: idToExclude
                    ? { assetTag: dto.assetTag, id: idToExclude }
                    : { assetTag: dto.assetTag },
                withDeleted: false,
            });
            if (exists && exists.id !== idToExclude) {
                throw new common_1.ConflictException('Asset with this assetTag already exists');
            }
        }
        if (dto.serialNumber) {
            const exists = await this.assetRepository.findOne({
                where: idToExclude
                    ? { serialNumber: dto.serialNumber, id: idToExclude }
                    : { serialNumber: dto.serialNumber },
                withDeleted: false,
            });
            if (exists && exists.id !== idToExclude) {
                throw new common_1.ConflictException('Asset with this serialNumber already exists');
            }
        }
    }
    async create(dto) {
        await this.ensureUnique({
            assetTag: dto.assetTag,
            serialNumber: dto.serialNumber,
        });
        const createPayload = {
            ...dto,
            purchaseCost: dto.purchaseCost !== undefined && dto.purchaseCost !== null
                ? dto.purchaseCost.toFixed(2)
                : undefined,
            status: dto.status ?? asset_entity_1.AssetStatus.AVAILABLE,
        };
        const asset = this.assetRepository.create(createPayload);
        return this.assetRepository.save(asset);
    }
    async findAll(query = {}) {
        const where = [];
        if (query.search) {
            const term = `%${query.search}%`;
            where.push({ name: (0, typeorm_2.Like)(term) });
            where.push({ assetTag: (0, typeorm_2.Like)(term) });
            where.push({ serialNumber: (0, typeorm_2.Like)(term) });
        }
        const baseWhere = {};
        if (query.category)
            baseWhere.category = query.category;
        if (query.status)
            baseWhere.status = query.status;
        if (typeof query.isActive === 'boolean')
            baseWhere.isActive = query.isActive;
        const orderByField = query.sortBy ?? 'createdAt';
        const orderByDir = (query.sortOrder ?? 'DESC');
        const options = {
            where: where.length
                ? where.map((w) => ({ ...w, ...baseWhere }))
                : baseWhere,
            order: { [orderByField]: orderByDir },
        };
        if (query.page && query.limit) {
            options.skip = (query.page - 1) * query.limit;
            options.take = query.limit;
        }
        return this.assetRepository.find(options);
    }
    async findOne(id) {
        const asset = await this.assetRepository.findOne({ where: { id } });
        if (!asset)
            throw new common_1.NotFoundException('Asset not found');
        return asset;
    }
    async update(id, dto) {
        if (dto.assetTag || dto.serialNumber) {
            await this.ensureUnique({ assetTag: dto.assetTag, serialNumber: dto.serialNumber }, id);
        }
        const updatePayload = {
            id,
            ...dto,
            purchaseCost: dto.purchaseCost !== undefined && dto.purchaseCost !== null
                ? dto.purchaseCost.toFixed(2)
                : undefined,
        };
        const entity = await this.assetRepository.preload(updatePayload);
        if (!entity)
            throw new common_1.NotFoundException('Asset not found');
        return this.assetRepository.save(entity);
    }
    async remove(id) {
        const result = await this.assetRepository.delete(id);
        if (!result.affected)
            throw new common_1.NotFoundException('Asset not found');
    }
};
exports.AssetService = AssetService;
exports.AssetService = AssetService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(asset_entity_1.Asset)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], AssetService);
//# sourceMappingURL=asset.service.js.map