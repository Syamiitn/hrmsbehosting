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
exports.AssetAssignmentService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const asset_assignment_entity_1 = require("./entities/asset-assignment.entity");
let AssetAssignmentService = class AssetAssignmentService {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    isDuplicateError(err) {
        return err?.code === 'ER_DUP_ENTRY' || err?.code === '23505';
    }
    toDate(value) {
        if (!value)
            return null;
        return value instanceof Date ? value : new Date(value);
    }
    async ensureAssetNotActivelyAssigned(assetId, excludeId) {
        const activeStatuses = [
            asset_assignment_entity_1.AssignmentStatus.ACTIVE,
            asset_assignment_entity_1.AssignmentStatus.OVERDUE,
        ];
        const where = {
            assetId,
            status: activeStatuses.length === 1 ? activeStatuses[0] : undefined,
        };
        const found = await this.repo.find({
            where: [
                { assetId, status: asset_assignment_entity_1.AssignmentStatus.ACTIVE },
                { assetId, status: asset_assignment_entity_1.AssignmentStatus.OVERDUE },
            ],
        });
        const conflict = found.find((a) => (excludeId ? a.id !== excludeId : true));
        if (conflict) {
            throw new common_1.ConflictException('Asset is already actively assigned');
        }
    }
    async create(dto) {
        try {
            const assignedAt = this.toDate(dto.assignedAt) ?? new Date();
            const dueDate = this.toDate(dto.dueDate);
            if (dueDate && dueDate < assignedAt) {
                throw new common_1.BadRequestException('dueDate cannot be before assignedAt');
            }
            const status = dto.status ?? asset_assignment_entity_1.AssignmentStatus.ACTIVE;
            if (status !== asset_assignment_entity_1.AssignmentStatus.RETURNED) {
                await this.ensureAssetNotActivelyAssigned(dto.assetId);
            }
            const entity = this.repo.create({
                ...dto,
                assignedAt,
                dueDate: dueDate ? dueDate.toISOString().substring(0, 10) : null,
                status,
            });
            return await this.repo.save(entity);
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.ConflictException)
                throw err;
            if (this.isDuplicateError(err))
                throw new common_1.ConflictException('Duplicate asset assignment detected');
            throw new common_1.InternalServerErrorException('Failed to create asset assignment');
        }
    }
    async findAll(query = {}) {
        try {
            const where = [];
            if (query.search) {
                const term = `%${query.search}%`;
                where.push({ notes: (0, typeorm_2.Like)(term) });
                where.push({ conditionOnAssign: (0, typeorm_2.Like)(term) });
                where.push({ conditionOnReturn: (0, typeorm_2.Like)(term) });
            }
            const baseWhere = {};
            if (query.assetId)
                baseWhere.assetId = query.assetId;
            if (query.employeeId)
                baseWhere.employeeId = query.employeeId;
            if (query.status)
                baseWhere.status = query.status;
            const options = {
                where: where.length
                    ? where.map((w) => ({ ...w, ...baseWhere }))
                    : baseWhere,
                order: { createdAt: 'DESC' },
            };
            if (query.page && query.limit) {
                options.skip = (query.page - 1) * query.limit;
                options.take = query.limit;
            }
            return await this.repo.find(options);
        }
        catch (err) {
            throw new common_1.InternalServerErrorException('Failed to fetch asset assignments');
        }
    }
    async findOne(id) {
        try {
            const entity = await this.repo.findOne({ where: { id } });
            if (!entity)
                throw new common_1.NotFoundException('Asset assignment not found');
            return entity;
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to fetch asset assignment');
        }
    }
    async update(id, dto) {
        try {
            const current = await this.repo.findOne({ where: { id } });
            if (!current)
                throw new common_1.NotFoundException('Asset assignment not found');
            const assignedAt = this.toDate(dto.assignedAt ?? current.assignedAt);
            const dueDate = this.toDate(dto.dueDate ?? current.dueDate);
            if (dueDate && assignedAt && dueDate < assignedAt) {
                throw new common_1.BadRequestException('dueDate cannot be before assignedAt');
            }
            const nextStatus = dto.status ?? current.status;
            const nextAssetId = dto.assetId ?? current.assetId;
            if (nextStatus !== asset_assignment_entity_1.AssignmentStatus.RETURNED) {
                await this.ensureAssetNotActivelyAssigned(nextAssetId, id);
            }
            let returnedAt = this.toDate(dto?.returnedAt);
            if (nextStatus === asset_assignment_entity_1.AssignmentStatus.RETURNED && !returnedAt) {
                returnedAt = new Date();
            }
            const updated = await this.repo.preload({
                id,
                ...dto,
                assignedAt: assignedAt ?? current.assignedAt,
                dueDate: dueDate
                    ? dueDate.toISOString().substring(0, 10)
                    : current.dueDate,
                status: nextStatus,
                returnedAt: returnedAt ?? current.returnedAt,
            });
            if (!updated)
                throw new common_1.NotFoundException('Asset assignment not found');
            return await this.repo.save(updated);
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.NotFoundException ||
                err instanceof common_1.ConflictException)
                throw err;
            if (this.isDuplicateError(err))
                throw new common_1.ConflictException('Duplicate asset assignment detected');
            throw new common_1.InternalServerErrorException('Failed to update asset assignment');
        }
    }
    async remove(id) {
        try {
            const result = await this.repo.delete(id);
            if (!result.affected)
                throw new common_1.NotFoundException('Asset assignment not found');
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to delete asset assignment');
        }
    }
};
exports.AssetAssignmentService = AssetAssignmentService;
exports.AssetAssignmentService = AssetAssignmentService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(asset_assignment_entity_1.AssetAssignment)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], AssetAssignmentService);
//# sourceMappingURL=asset-assignment.service.js.map