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
exports.DepartmentService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const department_entity_1 = require("./entities/department.entity");
const organization_department_mapping_service_1 = require("../mapping/organization-department/organization-department-mapping.service");
let DepartmentService = class DepartmentService {
    departmentRepo;
    orgDeptMappingService;
    constructor(departmentRepo, orgDeptMappingService) {
        this.departmentRepo = departmentRepo;
        this.orgDeptMappingService = orgDeptMappingService;
    }
    async create(createDepartmentDto) {
        try {
            if (!createDepartmentDto.name) {
                throw new common_1.BadRequestException('Department name is required');
            }
            const department = this.departmentRepo.create(createDepartmentDto);
            await this.departmentRepo.save(department);
            const companies = createDepartmentDto.companies || [];
            const entries = companies
                .filter((c) => !!c.organizationId)
                .map((company) => ({
                organizationId: company.organizationId,
                departmentId: department.id,
            }));
            await this.orgDeptMappingService.bulkUpsert({ entries });
            return department;
        }
        catch (error) {
            throw new common_1.InternalServerErrorException(error.message);
        }
    }
    async findAll() {
        try {
            return await this.departmentRepo.find();
        }
        catch (error) {
            throw new common_1.InternalServerErrorException('Failed to fetch departments');
        }
    }
    async findOne(id) {
        try {
            if (!id || id.trim() === '') {
                throw new common_1.BadRequestException('Invalid department ID');
            }
            const department = await this.departmentRepo.findOne({ where: { id } });
            if (!department) {
                throw new common_1.NotFoundException(`Department with ID ${id} not found`);
            }
            return department;
        }
        catch (error) {
            throw error;
        }
    }
    async update(id, updateDepartmentDto) {
        try {
            if (!id || id.trim() === '') {
                throw new common_1.BadRequestException('Invalid department ID');
            }
            const department = await this.departmentRepo.findOne({ where: { id } });
            if (!department) {
                throw new common_1.NotFoundException(`Department with ID ${id} not found`);
            }
            const updated = Object.assign(department, updateDepartmentDto);
            await this.departmentRepo.save(updated);
            const companies = updateDepartmentDto.companies || [];
            const entries = companies
                .filter((c) => !!c.organizationId)
                .map((company) => ({
                organizationId: company.organizationId,
                departmentId: department.id,
            }));
            await this.orgDeptMappingService.bulkUpsert({ entries });
            return department;
        }
        catch (error) {
            throw error;
        }
    }
    async remove(id) {
        try {
            if (!id || id.trim() === '') {
                throw new common_1.BadRequestException('Invalid department ID');
            }
            const department = await this.departmentRepo.findOne({ where: { id } });
            if (!department) {
                throw new common_1.NotFoundException(`Department with ID ${id} not found`);
            }
            await this.departmentRepo.delete(id);
            return { message: `Department with ID ${id} removed successfully` };
        }
        catch (error) {
            throw error;
        }
    }
};
exports.DepartmentService = DepartmentService;
exports.DepartmentService = DepartmentService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(department_entity_1.Department)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        organization_department_mapping_service_1.OrganizationDepartmentMappingService])
], DepartmentService);
//# sourceMappingURL=department.service.js.map