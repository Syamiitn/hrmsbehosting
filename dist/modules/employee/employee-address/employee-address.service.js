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
exports.EmployeeAddressService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const employee_address_entity_1 = require("./entities/employee-address.entity");
let EmployeeAddressService = class EmployeeAddressService {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    toDate(value) {
        if (!value)
            return null;
        return value instanceof Date ? value : new Date(value);
    }
    validateDates(fromDate, toDate) {
        const from = this.toDate(fromDate ?? undefined);
        const to = this.toDate(toDate ?? undefined);
        if (from && isNaN(from.getTime()))
            throw new common_1.BadRequestException('Invalid fromDate');
        if (to && isNaN(to.getTime()))
            throw new common_1.BadRequestException('Invalid toDate');
        if (from && to && to < from)
            throw new common_1.BadRequestException('toDate cannot be before fromDate');
    }
    async ensureUniquePrimary(employeeId, isPrimary, type, excludeId) {
        if (!isPrimary)
            return;
        const qb = this.repo
            .createQueryBuilder('a')
            .where('a.employeeId = :employeeId', { employeeId })
            .andWhere('a.isPrimary = :isPrimary', { isPrimary: true });
        if (type)
            qb.andWhere('a.type = :type', { type });
        if (excludeId)
            qb.andWhere('a.id != :excludeId', { excludeId });
        const exists = await qb.getOne();
        if (exists) {
            throw new common_1.ConflictException('Primary address already exists for this employee and type');
        }
    }
    async create(dto) {
        try {
            this.validateDates(dto.fromDate, dto.toDate);
            await this.ensureUniquePrimary(dto.employeeId, dto.isPrimary, dto.type ?? employee_address_entity_1.AddressType.OTHER);
            const entity = this.repo.create({
                ...dto,
                type: dto.type ?? employee_address_entity_1.AddressType.OTHER,
            });
            return await this.repo.save(entity);
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.ConflictException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to create employee address');
        }
    }
    async findAll(query = {}) {
        try {
            const where = [];
            if (query.search) {
                const term = `%${query.search}%`;
                where.push({ line1: (0, typeorm_2.Like)(term) });
                where.push({ line2: (0, typeorm_2.Like)(term) });
                where.push({ city: (0, typeorm_2.Like)(term) });
                where.push({ state: (0, typeorm_2.Like)(term) });
                where.push({ postalCode: (0, typeorm_2.Like)(term) });
            }
            const baseWhere = {};
            if (query.employeeId)
                baseWhere.employeeId = query.employeeId;
            if (query.type)
                baseWhere.type = query.type;
            if (query.city)
                baseWhere.city = query.city;
            if (query.state)
                baseWhere.state = query.state;
            if (query.country)
                baseWhere.country = query.country;
            if (typeof query.isPrimary === 'boolean')
                baseWhere.isPrimary = query.isPrimary;
            if (typeof query.isActive === 'boolean')
                baseWhere.isActive = query.isActive;
            if (query.fromFrom || query.fromTo) {
                const from = query.fromFrom ?? '0001-01-01';
                const to = query.fromTo ?? '9999-12-31';
                baseWhere.fromDate = (0, typeorm_2.Between)(from, to);
            }
            if (query.toFrom || query.toTo) {
                const from = query.toFrom ?? '0001-01-01';
                const to = query.toTo ?? '9999-12-31';
                baseWhere.toDate = (0, typeorm_2.Between)(from, to);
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
            throw new common_1.InternalServerErrorException('Failed to fetch employee addresses');
        }
    }
    async findOne(id) {
        try {
            const entity = await this.repo.findOne({ where: { id } });
            if (!entity)
                throw new common_1.NotFoundException('Employee address not found');
            return entity;
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to fetch employee address');
        }
    }
    async update(id, dto) {
        try {
            const current = await this.repo.findOne({ where: { id } });
            if (!current)
                throw new common_1.NotFoundException('Employee address not found');
            const fromDate = dto.fromDate ?? current.fromDate ?? undefined;
            const toDate = dto.toDate ?? current.toDate ?? undefined;
            this.validateDates(fromDate, toDate);
            const isPrimary = dto.isPrimary ?? current.isPrimary;
            const type = dto.type ?? current.type;
            await this.ensureUniquePrimary(current.employeeId, isPrimary, type, id);
            const updated = await this.repo.preload({
                id,
                ...dto,
                fromDate: fromDate ?? current.fromDate,
                toDate: toDate ?? current.toDate,
                isPrimary,
                type,
            });
            if (!updated)
                throw new common_1.NotFoundException('Employee address not found');
            return await this.repo.save(updated);
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.NotFoundException ||
                err instanceof common_1.ConflictException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to update employee address');
        }
    }
    async remove(id) {
        try {
            const result = await this.repo.delete(id);
            if (!result.affected)
                throw new common_1.NotFoundException('Employee address not found');
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to delete employee address');
        }
    }
};
exports.EmployeeAddressService = EmployeeAddressService;
exports.EmployeeAddressService = EmployeeAddressService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(employee_address_entity_1.EmployeeAddress)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], EmployeeAddressService);
//# sourceMappingURL=employee-address.service.js.map