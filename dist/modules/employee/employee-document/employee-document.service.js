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
exports.EmployeeDocumentService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const employee_document_entity_1 = require("./entities/employee-document.entity");
let EmployeeDocumentService = class EmployeeDocumentService {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    isDuplicateError(err) {
        return err?.code === 'ER_DUP_ENTRY' || err?.code === '23505';
    }
    parseDate(dateStr) {
        if (!dateStr)
            return null;
        return new Date(dateStr);
    }
    validateDates(issueDate, expiryDate) {
        const issue = this.parseDate(issueDate);
        const expiry = this.parseDate(expiryDate);
        if (issue && isNaN(issue.getTime()))
            throw new common_1.BadRequestException('Invalid issueDate');
        if (expiry && isNaN(expiry.getTime()))
            throw new common_1.BadRequestException('Invalid expiryDate');
        if (issue && expiry && expiry < issue) {
            throw new common_1.BadRequestException('expiryDate cannot be before issueDate');
        }
    }
    async create(dto) {
        try {
            this.validateDates(dto.issueDate, dto.expiryDate);
            const duplicate = await this.repo.findOne({
                where: { employeeId: dto.employeeId, title: dto.title },
            });
            if (duplicate)
                throw new common_1.ConflictException('Document title already exists for this employee');
            const entity = this.repo.create({
                ...dto,
                type: dto.type ?? employee_document_entity_1.DocumentType.OTHER,
            });
            return await this.repo.save(entity);
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.ConflictException)
                throw err;
            if (this.isDuplicateError(err))
                throw new common_1.ConflictException('Duplicate employee document detected');
            throw new common_1.InternalServerErrorException('Failed to create employee document');
        }
    }
    async findAll(query = {}) {
        try {
            const where = [];
            if (query.search) {
                const term = `%${query.search}%`;
                where.push({ title: (0, typeorm_2.Like)(term) });
                where.push({ fileName: (0, typeorm_2.Like)(term) });
                where.push({ filePath: (0, typeorm_2.Like)(term) });
            }
            const baseWhere = {};
            if (query.employeeId)
                baseWhere.employeeId = query.employeeId;
            if (typeof query.isVerified === 'boolean')
                baseWhere.isVerified = query.isVerified;
            if (typeof query.isActive === 'boolean')
                baseWhere.isActive = query.isActive;
            if (query.type)
                baseWhere.type = query.type;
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
            throw new common_1.InternalServerErrorException('Failed to fetch employee documents');
        }
    }
    async findOne(id) {
        try {
            const entity = await this.repo.findOne({ where: { id } });
            if (!entity)
                throw new common_1.NotFoundException('Employee document not found');
            return entity;
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to fetch employee document');
        }
    }
    async update(id, dto) {
        try {
            this.validateDates(dto.issueDate, dto.expiryDate);
            if (dto.employeeId || dto.title) {
                const current = await this.repo.findOne({ where: { id } });
                if (!current)
                    throw new common_1.NotFoundException('Employee document not found');
                const employeeId = dto.employeeId ?? current.employeeId;
                const title = dto.title ?? current.title;
                const duplicate = await this.repo.findOne({
                    where: { employeeId, title },
                });
                if (duplicate && duplicate.id !== id) {
                    throw new common_1.ConflictException('Document title already exists for this employee');
                }
            }
            const updated = await this.repo.preload({ id, ...dto });
            if (!updated)
                throw new common_1.NotFoundException('Employee document not found');
            return await this.repo.save(updated);
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.NotFoundException ||
                err instanceof common_1.ConflictException)
                throw err;
            if (this.isDuplicateError(err))
                throw new common_1.ConflictException('Duplicate employee document detected');
            throw new common_1.InternalServerErrorException('Failed to update employee document');
        }
    }
    async remove(id) {
        try {
            const result = await this.repo.delete(id);
            if (!result.affected)
                throw new common_1.NotFoundException('Employee document not found');
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to delete employee document');
        }
    }
};
exports.EmployeeDocumentService = EmployeeDocumentService;
exports.EmployeeDocumentService = EmployeeDocumentService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(employee_document_entity_1.EmployeeDocument)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], EmployeeDocumentService);
//# sourceMappingURL=employee-document.service.js.map