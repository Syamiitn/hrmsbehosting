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
exports.EmployeeJobDetailsController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const employee_job_details_service_1 = require("./employee-job-details.service");
const create_employee_job_details_dto_1 = require("./dto/create-employee-job-details.dto");
const update_employee_job_details_dto_1 = require("./dto/update-employee-job-details.dto");
const query_employee_job_details_dto_1 = require("./dto/query-employee-job-details.dto");
let EmployeeJobDetailsController = class EmployeeJobDetailsController {
    service;
    constructor(service) {
        this.service = service;
    }
    async create(dto) {
        try {
            return await this.service.create(dto);
        }
        catch (err) {
            throw err;
        }
    }
    async findAll(query) {
        try {
            return await this.service.findAll(query);
        }
        catch (err) {
            throw err;
        }
    }
    async findManagersByDepartment(departmentId) {
        try {
            return await this.service.findManagersByDepartmentId(departmentId);
        }
        catch (err) {
            throw err;
        }
    }
    async findOne(id) {
        try {
            return await this.service.findOne(id);
        }
        catch (err) {
            throw err;
        }
    }
    async update(id, dto) {
        try {
            return await this.service.update(id, dto);
        }
        catch (err) {
            throw err;
        }
    }
    async remove(id) {
        try {
            await this.service.remove(id);
        }
        catch (err) {
            throw err;
        }
    }
};
exports.EmployeeJobDetailsController = EmployeeJobDetailsController;
__decorate([
    (0, common_1.Post)(),
    openapi.ApiResponse({ status: 201, type: require("./entities/employee-job-details.entity").EmployeeJobDetails }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_employee_job_details_dto_1.CreateEmployeeJobDetailsDto]),
    __metadata("design:returntype", Promise)
], EmployeeJobDetailsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    openapi.ApiResponse({ status: 200, type: [require("./entities/employee-job-details.entity").EmployeeJobDetails] }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_employee_job_details_dto_1.QueryEmployeeJobDetailsDto]),
    __metadata("design:returntype", Promise)
], EmployeeJobDetailsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':departmentId/managers'),
    openapi.ApiResponse({ status: 200, type: [require("./entities/employee-job-details.entity").EmployeeJobDetails] }),
    __param(0, (0, common_1.Param)('departmentId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EmployeeJobDetailsController.prototype, "findManagersByDepartment", null);
__decorate([
    (0, common_1.Get)(':id'),
    openapi.ApiResponse({ status: 200, type: require("./entities/employee-job-details.entity").EmployeeJobDetails }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EmployeeJobDetailsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    openapi.ApiResponse({ status: 200, type: require("./entities/employee-job-details.entity").EmployeeJobDetails }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_employee_job_details_dto_1.UpdateEmployeeJobDetailsDto]),
    __metadata("design:returntype", Promise)
], EmployeeJobDetailsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(204),
    openapi.ApiResponse({ status: 204 }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EmployeeJobDetailsController.prototype, "remove", null);
exports.EmployeeJobDetailsController = EmployeeJobDetailsController = __decorate([
    (0, common_1.Controller)('employee-job-details'),
    (0, common_1.UsePipes)(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    })),
    __metadata("design:paramtypes", [employee_job_details_service_1.EmployeeJobDetailsService])
], EmployeeJobDetailsController);
//# sourceMappingURL=employee-job-details.controller.js.map