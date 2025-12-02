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
exports.EmployeeStatutoryIdService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const employee_statutory_id_entity_1 = require("./entities/employee-statutory-id.entity");
let EmployeeStatutoryIdService = class EmployeeStatutoryIdService {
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
    validateDates(issueDate, expiryDate) {
        const issue = this.toDate(issueDate);
        const expiry = this.toDate(expiryDate);
        if (issue && isNaN(issue.getTime()))
            throw new common_1.BadRequestException('Invalid issueDate');
        if (expiry && isNaN(expiry.getTime()))
            throw new common_1.BadRequestException('Invalid expiryDate');
        if (issue && expiry && expiry < issue) {
            throw new common_1.BadRequestException('expiryDate cannot be before issueDate');
        }
    }
    async ensureUnique(dto, excludeId) {
        if (dto.idNumber) {
            const existingByNumber = await this.repo.findOne({
                where: { idNumber: dto.idNumber },
            });
            if (existingByNumber && existingByNumber.id !== excludeId) {
                throw new common_1.ConflictException('idNumber already exists');
            }
        }
        if (dto.type) {
            const existingByPair = await this.repo.findOne({
                where: { employeeId: dto.employeeId, type: dto.type },
            });
            if (existingByPair && existingByPair.id !== excludeId) {
                throw new common_1.ConflictException('Employee already has an ID of this type');
            }
        }
    }
    async create(dto) {
        try {
            this.validateDates(dto.issueDate, dto.expiryDate);
            await this.ensureUnique({
                employeeId: dto.employeeId,
                type: dto.type ?? employee_statutory_id_entity_1.StatutoryIdType.OTHER,
                idNumber: dto.idNumber,
            });
            const entity = this.repo.create({
                ...dto,
                type: dto.type ?? employee_statutory_id_entity_1.StatutoryIdType.OTHER,
            });
            return await this.repo.save(entity);
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.ConflictException)
                throw err;
            if (this.isDuplicateError(err))
                throw new common_1.ConflictException('Duplicate statutory id detected');
            throw new common_1.InternalServerErrorException('Failed to create statutory id');
        }
    }
    async findAll(query = {}) {
        try {
            const where = [];
            if (query.search) {
                const term = `%${query.search}%`;
                where.push({ idNumber: (0, typeorm_2.Like)(term) });
                where.push({ issuedBy: (0, typeorm_2.Like)(term) });
                where.push({ notes: (0, typeorm_2.Like)(term) });
            }
            const baseWhere = {};
            if (query.employeeId)
                baseWhere.employeeId = query.employeeId;
            if (query.type)
                baseWhere.type = query.type;
            if (query.country)
                baseWhere.country = query.country;
            if (typeof query.isVerified === 'boolean')
                baseWhere.isVerified = query.isVerified;
            if (typeof query.isActive === 'boolean')
                baseWhere.isActive = query.isActive;
            if (query.issueFrom || query.issueTo) {
                const from = query.issueFrom ?? '0001-01-01';
                const to = query.issueTo ?? '9999-12-31';
                baseWhere.issueDate = (0, typeorm_2.Between)(from, to);
            }
            if (query.expiryFrom || query.expiryTo) {
                const from = query.expiryFrom ?? '0001-01-01';
                const to = query.expiryTo ?? '9999-12-31';
                baseWhere.expiryDate = (0, typeorm_2.Between)(from, to);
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
            throw new common_1.InternalServerErrorException('Failed to fetch statutory ids');
        }
    }
    async findOne(id) {
        try {
            const entity = await this.repo.findOne({ where: { id } });
            if (!entity)
                throw new common_1.NotFoundException('Statutory id not found');
            return entity;
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to fetch statutory id');
        }
    }
    async update(id, dto) {
        try {
            const current = await this.repo.findOne({ where: { id } });
            if (!current)
                throw new common_1.NotFoundException('Statutory id not found');
            this.validateDates(dto.issueDate ?? current.issueDate ?? undefined, dto.expiryDate ?? current.expiryDate ?? undefined);
            if (dto.idNumber || dto.type) {
                await this.ensureUnique({
                    employeeId: current.employeeId,
                    type: dto.type ?? current.type,
                    idNumber: dto.idNumber,
                }, id);
            }
            const updated = await this.repo.preload({ id, ...dto });
            if (!updated)
                throw new common_1.NotFoundException('Statutory id not found');
            return await this.repo.save(updated);
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.NotFoundException ||
                err instanceof common_1.ConflictException)
                throw err;
            if (this.isDuplicateError(err))
                throw new common_1.ConflictException('Duplicate statutory id detected');
            throw new common_1.InternalServerErrorException('Failed to update statutory id');
        }
    }
    async remove(id) {
        try {
            const result = await this.repo.delete(id);
            if (!result.affected)
                throw new common_1.NotFoundException('Statutory id not found');
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to delete statutory id');
        }
    }
};
exports.EmployeeStatutoryIdService = EmployeeStatutoryIdService;
exports.EmployeeStatutoryIdService = EmployeeStatutoryIdService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(employee_statutory_id_entity_1.EmployeeStatutoryId)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], EmployeeStatutoryIdService);
//# sourceMappingURL=employee-statutory-id.service.js.map