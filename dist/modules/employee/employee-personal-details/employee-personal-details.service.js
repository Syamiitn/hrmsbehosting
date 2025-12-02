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
exports.EmployeePersonalDetailsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const employee_entity_1 = require("../employee/entities/employee.entity");
const employee_personal_details_entity_1 = require("./entities/employee-personal-details.entity");
let EmployeePersonalDetailsService = class EmployeePersonalDetailsService {
    repo;
    empRepo;
    constructor(repo, empRepo) {
        this.repo = repo;
        this.empRepo = empRepo;
    }
    async ensureEmployeeExists(id) {
        const emp = await this.empRepo.findOne({ where: { id } });
        if (!emp)
            throw new common_1.BadRequestException('employeeId does not exist');
    }
    normalizeStringArray(arr) {
        if (arr == null)
            return arr;
        const clean = Array.from(new Set(arr.map((s) => String(s).trim()).filter(Boolean)));
        return clean;
    }
    validate(dto) {
        if (dto.maritalStatus &&
            dto.maritalStatus !== 'married' &&
            dto.spouseName) {
        }
        if (dto.disability && !dto.disabilityDetails) {
            throw new common_1.BadRequestException('disabilityDetails required when disability is true');
        }
        const phonePattern = /^[+0-9()\-\s]*$/;
        if (dto.phoneNumber && !phonePattern.test(dto.phoneNumber))
            throw new common_1.BadRequestException('Invalid phoneNumber');
        if (dto.emergencyContactNumber &&
            !phonePattern.test(dto.emergencyContactNumber))
            throw new common_1.BadRequestException('Invalid emergencyContactNumber');
    }
    async create(dto) {
        try {
            await this.ensureEmployeeExists(dto.employeeId);
            const existing = await this.repo.findOne({
                where: { employeeId: dto.employeeId },
            });
            if (existing)
                throw new common_1.ConflictException('Personal details already exist for this employee');
            this.validate(dto);
            const entity = this.repo.create({
                ...dto,
                languagesKnown: this.normalizeStringArray(dto.languagesKnown),
            });
            const saved = (await this.repo.save(entity));
            return saved;
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.ConflictException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to create personal details');
        }
    }
    async findAll(query) {
        try {
            const base = {};
            if (query.employeeId)
                base.employeeId = query.employeeId;
            if (query.maritalStatus)
                base.maritalStatus = query.maritalStatus;
            if (query.bloodGroup)
                base.bloodGroup = query.bloodGroup;
            const orderBy = query.sortBy ?? 'createdAt';
            const orderDir = (query.sortOrder ?? 'DESC');
            const options = { where: base, order: { [orderBy]: orderDir } };
            if (query.page && query.limit) {
                options.skip = (query.page - 1) * query.limit;
                options.take = query.limit;
            }
            return await this.repo.find(options);
        }
        catch {
            throw new common_1.InternalServerErrorException('Failed to fetch personal details');
        }
    }
    async findOne(id) {
        const entity = await this.repo.findOne({ where: { id } });
        if (!entity)
            throw new common_1.NotFoundException('Personal details not found');
        return entity;
    }
    async update(id, dto) {
        try {
            const current = await this.repo.findOne({ where: { id } });
            if (!current)
                throw new common_1.NotFoundException('Personal details not found');
            this.validate(dto);
            const updated = await this.repo.preload({
                id,
                ...dto,
                languagesKnown: this.normalizeStringArray(dto.languagesKnown),
            });
            if (!updated)
                throw new common_1.NotFoundException('Personal details not found');
            console.log(updated, 111111111111111111111111);
            const saved = await this.repo.save(updated);
            console.log(saved, 222222222222222222222222);
            return saved;
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.NotFoundException ||
                err instanceof common_1.ConflictException)
                throw err.message;
            throw new common_1.InternalServerErrorException(err.message ?? 'Failed to update personal details');
        }
    }
    async remove(id) {
        const result = await this.repo.delete(id);
        if (!result.affected)
            throw new common_1.NotFoundException('Personal details not found');
    }
};
exports.EmployeePersonalDetailsService = EmployeePersonalDetailsService;
exports.EmployeePersonalDetailsService = EmployeePersonalDetailsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(employee_personal_details_entity_1.EmployeePersonalDetails)),
    __param(1, (0, typeorm_1.InjectRepository)(employee_entity_1.Employee)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], EmployeePersonalDetailsService);
//# sourceMappingURL=employee-personal-details.service.js.map