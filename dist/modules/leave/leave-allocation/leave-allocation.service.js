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
exports.LeaveAllocationService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const leave_allocation_entity_1 = require("./entities/leave-allocation.entity");
let LeaveAllocationService = class LeaveAllocationService {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    isDuplicateError(err) {
        return err?.code === 'ER_DUP_ENTRY' || err?.code === '23505';
    }
    toFixed2(n) {
        const v = Number.isFinite(n) ? n : 0;
        if (v < 0)
            throw new common_1.BadRequestException('allocatedDays cannot be negative');
        return (Math.round(v * 100) / 100).toFixed(2);
    }
    async create(dto) {
        try {
            const entity = this.repo.create({
                ...dto,
                allocatedDays: this.toFixed2(dto.allocatedDays),
            });
            return await this.repo.save(entity);
        }
        catch (err) {
            if (this.isDuplicateError(err))
                throw new common_1.ConflictException('Duplicate leave allocation detected');
            throw new common_1.InternalServerErrorException('Failed to create leave allocation');
        }
    }
    async findAll(query = {}) {
        try {
            const where = [];
            if (query.search) {
                const term = `%${query.search}%`;
                where.push({ reason: (0, typeorm_2.Like)(term) });
                where.push({ referenceCode: (0, typeorm_2.Like)(term) });
            }
            const baseWhere = {};
            if (query.employeeId)
                baseWhere.employeeId = query.employeeId;
            if (query.leaveTypeId)
                baseWhere.leaveTypeId = query.leaveTypeId;
            if (query.year)
                baseWhere.year = query.year;
            if (query.minDays !== undefined || query.maxDays !== undefined) {
                const min = this.toFixed2(query.minDays ?? 0);
                const max = this.toFixed2(query.maxDays ?? 99999);
                baseWhere.allocatedDays = (0, typeorm_2.Between)(min, max);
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
            throw new common_1.InternalServerErrorException('Failed to fetch leave allocations');
        }
    }
    async findOne(id) {
        try {
            const entity = await this.repo.findOne({ where: { id } });
            if (!entity)
                throw new common_1.NotFoundException('Leave allocation not found');
            return entity;
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to fetch leave allocation');
        }
    }
    async update(id, dto) {
        try {
            const updated = await this.repo.preload({
                id,
                ...dto,
                allocatedDays: dto.allocatedDays !== undefined
                    ? this.toFixed2(dto.allocatedDays)
                    : undefined,
            });
            if (!updated)
                throw new common_1.NotFoundException('Leave allocation not found');
            return await this.repo.save(updated);
        }
        catch (err) {
            if (this.isDuplicateError(err))
                throw new common_1.ConflictException('Duplicate leave allocation detected');
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to update leave allocation');
        }
    }
    async remove(id) {
        try {
            const result = await this.repo.delete(id);
            if (!result.affected)
                throw new common_1.NotFoundException('Leave allocation not found');
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to delete leave allocation');
        }
    }
};
exports.LeaveAllocationService = LeaveAllocationService;
exports.LeaveAllocationService = LeaveAllocationService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(leave_allocation_entity_1.LeaveAllocation)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], LeaveAllocationService);
//# sourceMappingURL=leave-allocation.service.js.map