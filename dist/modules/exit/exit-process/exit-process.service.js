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
exports.ExitProcessService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const exit_process_entity_1 = require("./entities/exit-process.entity");
let ExitProcessService = class ExitProcessService {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    toDate(value) {
        if (!value)
            return null;
        return value instanceof Date ? value : new Date(value);
    }
    validateDates(startStr, plannedStr, actualStr) {
        const start = this.toDate(startStr);
        if (!start || isNaN(start.getTime()))
            throw new common_1.BadRequestException('Invalid startDate');
        if (plannedStr) {
            const planned = this.toDate(plannedStr);
            if (isNaN(planned.getTime()))
                throw new common_1.BadRequestException('Invalid plannedExitDate');
            if (planned < start)
                throw new common_1.BadRequestException('plannedExitDate cannot be before startDate');
        }
        if (actualStr) {
            const actual = this.toDate(actualStr);
            if (isNaN(actual.getTime()))
                throw new common_1.BadRequestException('Invalid actualExitDate');
            if (actual < start)
                throw new common_1.BadRequestException('actualExitDate cannot be before startDate');
            if (plannedStr && actualStr) {
                const planned = this.toDate(plannedStr);
                if (actual < planned)
                    throw new common_1.BadRequestException('actualExitDate cannot be before plannedExitDate');
            }
        }
    }
    requiresAllClearances(status) {
        return (status === exit_process_entity_1.ExitProcessStatus.CLEARED ||
            status === exit_process_entity_1.ExitProcessStatus.COMPLETED);
    }
    areClearancesSatisfied(e) {
        return !!(e.assetsCleared &&
            e.financeCleared &&
            e.itCleared &&
            e.hrCleared &&
            e.managerCleared);
    }
    async ensureNoOpenForEmployee(employeeId, status, excludeId) {
        if (status === exit_process_entity_1.ExitProcessStatus.CANCELED)
            return;
        const qb = this.repo
            .createQueryBuilder('ep')
            .where('ep.employeeId = :employeeId', { employeeId })
            .andWhere('ep.status != :canceled', {
            canceled: exit_process_entity_1.ExitProcessStatus.CANCELED,
        });
        if (excludeId)
            qb.andWhere('ep.id != :excludeId', { excludeId });
        const existing = await qb.getOne();
        if (existing)
            throw new common_1.ConflictException('An active exit process already exists for this employee');
    }
    async create(dto) {
        try {
            const status = dto.status ?? exit_process_entity_1.ExitProcessStatus.INITIATED;
            this.validateDates(dto.startDate, dto.plannedExitDate, dto.actualExitDate);
            await this.ensureNoOpenForEmployee(dto.employeeId, status);
            if (this.requiresAllClearances(status) &&
                !this.areClearancesSatisfied(dto)) {
                throw new common_1.BadRequestException('All clearances must be true when status is CLEARED or COMPLETED');
            }
            let completedAt = undefined;
            if (status === exit_process_entity_1.ExitProcessStatus.COMPLETED) {
                completedAt = new Date();
            }
            const entity = this.repo.create({
                ...dto,
                status,
                completedAt: completedAt ?? null,
            });
            return await this.repo.save(entity);
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.ConflictException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to create exit process');
        }
    }
    async findAll(query = {}) {
        try {
            const where = [];
            if (query.search) {
                const term = `%${query.search}%`;
                where.push({ reason: (0, typeorm_2.Like)(term) });
                where.push({ clearanceNotes: (0, typeorm_2.Like)(term) });
            }
            const baseWhere = {};
            if (query.employeeId)
                baseWhere.employeeId = query.employeeId;
            if (query.status)
                baseWhere.status = query.status;
            if (typeof query.isActive === 'boolean')
                baseWhere.isActive = query.isActive;
            if (typeof query.assetsCleared === 'boolean')
                baseWhere.assetsCleared = query.assetsCleared;
            if (typeof query.financeCleared === 'boolean')
                baseWhere.financeCleared = query.financeCleared;
            if (typeof query.itCleared === 'boolean')
                baseWhere.itCleared = query.itCleared;
            if (typeof query.hrCleared === 'boolean')
                baseWhere.hrCleared = query.hrCleared;
            if (typeof query.managerCleared === 'boolean')
                baseWhere.managerCleared = query.managerCleared;
            if (query.startFrom || query.startTo) {
                const from = query.startFrom ?? '0001-01-01';
                const to = query.startTo ?? '9999-12-31';
                baseWhere.startDate = (0, typeorm_2.Between)(from, to);
            }
            if (query.plannedFrom || query.plannedTo) {
                const from = query.plannedFrom ?? '0001-01-01';
                const to = query.plannedTo ?? '9999-12-31';
                baseWhere.plannedExitDate = (0, typeorm_2.Between)(from, to);
            }
            if (query.actualFrom || query.actualTo) {
                const from = query.actualFrom ?? '0001-01-01';
                const to = query.actualTo ?? '9999-12-31';
                baseWhere.actualExitDate = (0, typeorm_2.Between)(from, to);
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
            throw new common_1.InternalServerErrorException('Failed to fetch exit processes');
        }
    }
    async findOne(id) {
        try {
            const entity = await this.repo.findOne({ where: { id } });
            if (!entity)
                throw new common_1.NotFoundException('Exit process not found');
            return entity;
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to fetch exit process');
        }
    }
    async update(id, dto) {
        try {
            const current = await this.repo.findOne({ where: { id } });
            if (!current)
                throw new common_1.NotFoundException('Exit process not found');
            const status = dto.status ?? current.status;
            const startDate = dto.startDate ?? current.startDate;
            const planned = dto.plannedExitDate ?? current.plannedExitDate ?? undefined;
            const actual = dto.actualExitDate ?? current.actualExitDate ?? undefined;
            this.validateDates(startDate, planned, actual);
            await this.ensureNoOpenForEmployee(current.employeeId, status, id);
            if (this.requiresAllClearances(status)) {
                const candidate = {
                    assetsCleared: dto.assetsCleared ?? current.assetsCleared,
                    financeCleared: dto.financeCleared ?? current.financeCleared,
                    itCleared: dto.itCleared ?? current.itCleared,
                    hrCleared: dto.hrCleared ?? current.hrCleared,
                    managerCleared: dto.managerCleared ?? current.managerCleared,
                };
                if (!this.areClearancesSatisfied(candidate)) {
                    throw new common_1.BadRequestException('All clearances must be true when status is CLEARED or COMPLETED');
                }
            }
            let completedAt = dto?.completedAt;
            if (status === exit_process_entity_1.ExitProcessStatus.COMPLETED && !completedAt) {
                completedAt = current.completedAt ?? new Date();
            }
            const updated = await this.repo.preload({
                id,
                ...dto,
                status,
                startDate,
                plannedExitDate: planned,
                actualExitDate: actual,
                completedAt: completedAt !== undefined ? completedAt : current.completedAt,
            });
            if (!updated)
                throw new common_1.NotFoundException('Exit process not found');
            return await this.repo.save(updated);
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.NotFoundException ||
                err instanceof common_1.ConflictException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to update exit process');
        }
    }
    async remove(id) {
        try {
            const result = await this.repo.delete(id);
            if (!result.affected)
                throw new common_1.NotFoundException('Exit process not found');
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to delete exit process');
        }
    }
};
exports.ExitProcessService = ExitProcessService;
exports.ExitProcessService = ExitProcessService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(exit_process_entity_1.ExitProcess)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ExitProcessService);
//# sourceMappingURL=exit-process.service.js.map