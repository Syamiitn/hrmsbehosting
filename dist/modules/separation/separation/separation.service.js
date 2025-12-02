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
exports.SeparationService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const separation_entity_1 = require("./entities/separation.entity");
let SeparationService = class SeparationService {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    toDate(value) {
        if (!value)
            return null;
        return value instanceof Date ? value : new Date(value);
    }
    toYMD(d) {
        const y = d.getUTCFullYear();
        const m = String(d.getUTCMonth() + 1).padStart(2, '0');
        const day = String(d.getUTCDate()).padStart(2, '0');
        return `${y}-${m}-${day}`;
    }
    validateDates(dto) {
        const intended = this.toDate(dto.intendedDate);
        const intendedLast = this.toDate(dto.intendedLastWorkingDate);
        const approvedLast = this.toDate(dto.approvedLastWorkingDate);
        const npStart = this.toDate(dto.noticePeriodStartDate);
        const npEnd = this.toDate(dto.noticePeriodEndDate);
        if (!intended || isNaN(intended.getTime()))
            throw new common_1.BadRequestException('Invalid intendedDate');
        if (!intendedLast || isNaN(intendedLast.getTime()))
            throw new common_1.BadRequestException('Invalid intendedLastWorkingDate');
        if (intendedLast < intended)
            throw new common_1.BadRequestException('intendedLastWorkingDate cannot be before intendedDate');
        if (approvedLast && approvedLast < intended)
            throw new common_1.BadRequestException('approvedLastWorkingDate cannot be before intendedDate');
        if (npStart && npEnd && npEnd < npStart)
            throw new common_1.BadRequestException('noticePeriodEndDate cannot be before noticePeriodStartDate');
    }
    async create(dto) {
        const status = dto.status ?? separation_entity_1.SeparationStatus.DRAFT;
        this.validateDates({
            intendedDate: dto.intendedDate,
            intendedLastWorkingDate: dto.intendedLastWorkingDate,
            approvedLastWorkingDate: dto.approvedLastWorkingDate,
            noticePeriodStartDate: dto.noticePeriodStartDate,
            noticePeriodEndDate: dto.noticePeriodEndDate,
        });
        const entity = this.repo.create({
            ...dto,
            status,
        });
        return await this.repo.save(entity);
    }
    async findAll(query) {
        const where = [];
        const base = {};
        if (query.employeeId)
            base.employeeId = query.employeeId;
        if (query.managerId)
            base.managerId = query.managerId;
        if (query.hrId)
            base.managerId = query.managerId;
        if (query.managerApproval)
            base.managerApproval = query.managerApproval;
        if (query.status)
            base.status = query.status;
        if (query.assetStatus)
            base.assetStatus = query.assetStatus;
        if (query.type)
            base.type = query.type;
        if (query.reasonId)
            base.reasonId = query.reasonId;
        if (query.intendedFrom || query.intendedTo) {
            const from = query.intendedFrom ?? '0001-01-01';
            const to = query.intendedTo ?? '9999-12-31';
            base.intendedDate = (0, typeorm_2.Between)(from, to);
        }
        if (query.lastWorkingFrom || query.lastWorkingTo) {
            const from = query.lastWorkingFrom ?? '0001-01-01';
            const to = query.lastWorkingTo ?? '9999-12-31';
            base.intendedLastWorkingDate = (0, typeorm_2.Between)(from, to);
        }
        if (query.search) {
            const term = `%${query.search}%`;
            where.push({ reasonNote: (0, typeorm_2.Like)(term) });
            where.push({ remarks: (0, typeorm_2.Like)(term) });
        }
        const orderByField = query.sortBy ?? 'createdAt';
        const orderByDir = (query.sortOrder ?? 'DESC');
        const options = {
            where: where.length ? where.map(w => ({ ...w, ...base })) : base,
            order: { [orderByField]: orderByDir },
            relations: {
                employee: {
                    personalDetails: true,
                },
            }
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
            throw new common_1.NotFoundException('Separation not found');
        return entity;
    }
    async update(id, dto) {
        this.validateDates({
            intendedDate: dto.intendedDate,
            intendedLastWorkingDate: dto.intendedLastWorkingDate,
            approvedLastWorkingDate: dto.approvedLastWorkingDate,
            noticePeriodStartDate: dto.noticePeriodStartDate,
            noticePeriodEndDate: dto.noticePeriodEndDate,
        });
        const entity = await this.repo.preload({
            id,
            ...dto,
        });
        if (!entity)
            throw new common_1.NotFoundException('Separation not found');
        return this.repo.save(entity);
    }
    async remove(id) {
        const result = await this.repo.delete(id);
        if (!result.affected)
            throw new common_1.NotFoundException('Separation not found');
    }
};
exports.SeparationService = SeparationService;
exports.SeparationService = SeparationService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(separation_entity_1.Separation)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], SeparationService);
//# sourceMappingURL=separation.service.js.map