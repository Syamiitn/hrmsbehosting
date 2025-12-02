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
exports.SeparationTaskService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const separation_entity_1 = require("../separation/entities/separation.entity");
const separation_task_entity_1 = require("./entities/separation-task.entity");
let SeparationTaskService = class SeparationTaskService {
    repo;
    sepRepo;
    constructor(repo, sepRepo) {
        this.repo = repo;
        this.sepRepo = sepRepo;
    }
    toDate(value) {
        if (!value)
            return null;
        return value instanceof Date ? value : new Date(value);
    }
    async ensureSeparationExists(id) {
        const sep = await this.sepRepo.findOne({ where: { id } });
        if (!sep)
            throw new common_1.NotFoundException('Separation not found');
        return sep;
    }
    validateDueWithinSeparation(sep, due) {
        if (!due)
            return;
        const dueDate = this.toDate(due);
        if (!dueDate || isNaN(dueDate.getTime()))
            throw new common_1.BadRequestException('Invalid dueDate');
        const start = this.toDate(sep.intendedDate);
        const end = this.toDate(sep.approvedLastWorkingDate ?? sep.intendedLastWorkingDate);
        if (dueDate < start || dueDate > end) {
            throw new common_1.BadRequestException('dueDate must be within the separation window');
        }
    }
    async create(dto) {
        try {
            const sep = await this.ensureSeparationExists(dto.separationId);
            this.validateDueWithinSeparation(sep, dto.dueDate);
            const entity = this.repo.create({
                ...dto,
            });
            return await this.repo.save(entity);
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to create separation task');
        }
    }
    async findAll(query) {
        const base = {};
        const where = [];
        if (query.separationId)
            base.separationId = query.separationId;
        if (query.assignedTo)
            base.assignedTo = query.assignedTo;
        if (query.status)
            base.status = query.status;
        if (query.priority)
            base.priority = query.priority;
        if (query.dueFrom || query.dueTo) {
            const from = query.dueFrom ?? '0001-01-01';
            const to = query.dueTo ?? '9999-12-31';
            base.dueDate = (0, typeorm_2.Between)(from, to);
        }
        if (query.search) {
            const term = `%${query.search}%`;
            where.push({ title: (0, typeorm_2.Like)(term) });
            where.push({ description: (0, typeorm_2.Like)(term) });
            where.push({ remarks: (0, typeorm_2.Like)(term) });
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
        const task = await this.repo.findOne({ where: { id } });
        if (!task)
            throw new common_1.NotFoundException('Separation task not found');
        return task;
    }
    async update(id, dto) {
        if (dto.dueDate || dto.separationId) {
            const sepId = dto.separationId ?? (await this.findOne(id)).separationId;
            const sep = await this.ensureSeparationExists(sepId);
            this.validateDueWithinSeparation(sep, dto.dueDate);
        }
        const entity = await this.repo.preload({
            id,
            ...dto,
        });
        if (!entity)
            throw new common_1.NotFoundException('Separation task not found');
        return this.repo.save(entity);
    }
    async remove(id) {
        const result = await this.repo.delete(id);
        if (!result.affected)
            throw new common_1.NotFoundException('Separation task not found');
    }
    async complete(id, completedBy) {
        const task = await this.findOne(id);
        if (task.status === separation_task_entity_1.SeparationTaskStatus.COMPLETED)
            return task;
        task.status = separation_task_entity_1.SeparationTaskStatus.COMPLETED;
        task.completedAt = new Date();
        task.completedBy = completedBy ?? task.completedBy ?? null;
        return this.repo.save(task);
    }
};
exports.SeparationTaskService = SeparationTaskService;
exports.SeparationTaskService = SeparationTaskService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(separation_task_entity_1.SeparationTask)),
    __param(1, (0, typeorm_1.InjectRepository)(separation_entity_1.Separation)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], SeparationTaskService);
//# sourceMappingURL=separation-task.service.js.map