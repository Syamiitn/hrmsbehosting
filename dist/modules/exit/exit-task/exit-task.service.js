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
exports.ExitTaskService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const exit_task_entity_1 = require("./entities/exit-task.entity");
let ExitTaskService = class ExitTaskService {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    toDate(value) {
        if (!value)
            return null;
        return value instanceof Date ? value : new Date(value);
    }
    async ensureNoDuplicateOpen(employeeId, title, status, excludeId) {
        if ([exit_task_entity_1.ExitTaskStatus.COMPLETED, exit_task_entity_1.ExitTaskStatus.CANCELED].includes(status))
            return;
        const qb = this.repo
            .createQueryBuilder('t')
            .where('t.employeeId = :employeeId', { employeeId })
            .andWhere('t.title = :title', { title })
            .andWhere('t.status IN (:...statuses)', {
            statuses: [exit_task_entity_1.ExitTaskStatus.PENDING, exit_task_entity_1.ExitTaskStatus.IN_PROGRESS],
        });
        if (excludeId)
            qb.andWhere('t.id != :excludeId', { excludeId });
        const conflict = await qb.getOne();
        if (conflict) {
            throw new common_1.ConflictException('An active task with the same title already exists for this employee');
        }
    }
    async create(dto) {
        try {
            const status = dto.status ?? exit_task_entity_1.ExitTaskStatus.PENDING;
            await this.ensureNoDuplicateOpen(dto.employeeId, dto.title, status);
            let completedAt = dto.completedAt
                ? this.toDate(dto.completedAt)
                : undefined;
            if (status === exit_task_entity_1.ExitTaskStatus.COMPLETED && !completedAt) {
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
            if (err instanceof common_1.ConflictException ||
                err instanceof common_1.BadRequestException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to create exit task');
        }
    }
    async findAll(query = {}) {
        try {
            const where = [];
            if (query.search) {
                const term = `%${query.search}%`;
                where.push({ title: (0, typeorm_2.Like)(term) });
                where.push({ description: (0, typeorm_2.Like)(term) });
            }
            const baseWhere = {};
            if (query.employeeId)
                baseWhere.employeeId = query.employeeId;
            if (query.assignedToId)
                baseWhere.assignedToId = query.assignedToId;
            if (query.status)
                baseWhere.status = query.status;
            if (typeof query.isMandatory === 'boolean')
                baseWhere.isMandatory = query.isMandatory;
            if (typeof query.isActive === 'boolean')
                baseWhere.isActive = query.isActive;
            if (query.dueFrom || query.dueTo) {
                const from = query.dueFrom ?? '0001-01-01';
                const to = query.dueTo ?? '9999-12-31';
                baseWhere.dueDate = (0, typeorm_2.Between)(from, to);
            }
            if (query.completedFrom || query.completedTo) {
                const from = query.completedFrom ?? '0001-01-01';
                const to = query.completedTo ?? '9999-12-31';
                baseWhere.completedAt = (0, typeorm_2.Between)(new Date(from), new Date(to));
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
            throw new common_1.InternalServerErrorException('Failed to fetch exit tasks');
        }
    }
    async findOne(id) {
        try {
            const entity = await this.repo.findOne({ where: { id } });
            if (!entity)
                throw new common_1.NotFoundException('Exit task not found');
            return entity;
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to fetch exit task');
        }
    }
    async update(id, dto) {
        try {
            const current = await this.repo.findOne({ where: { id } });
            if (!current)
                throw new common_1.NotFoundException('Exit task not found');
            const nextStatus = dto.status ?? current.status;
            const nextTitle = dto.title ?? current.title;
            const employeeId = current.employeeId;
            await this.ensureNoDuplicateOpen(employeeId, nextTitle, nextStatus, id);
            let completedAt = dto.completedAt
                ? this.toDate(dto.completedAt)
                : undefined;
            if (nextStatus === exit_task_entity_1.ExitTaskStatus.COMPLETED && !completedAt) {
                completedAt = current.completedAt ?? new Date();
            }
            const updated = await this.repo.preload({
                id,
                ...dto,
                title: nextTitle,
                status: nextStatus,
                completedAt: completedAt !== undefined ? completedAt : current.completedAt,
            });
            if (!updated)
                throw new common_1.NotFoundException('Exit task not found');
            return await this.repo.save(updated);
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.NotFoundException ||
                err instanceof common_1.ConflictException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to update exit task');
        }
    }
    async remove(id) {
        try {
            const result = await this.repo.delete(id);
            if (!result.affected)
                throw new common_1.NotFoundException('Exit task not found');
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to delete exit task');
        }
    }
};
exports.ExitTaskService = ExitTaskService;
exports.ExitTaskService = ExitTaskService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(exit_task_entity_1.ExitTask)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ExitTaskService);
//# sourceMappingURL=exit-task.service.js.map