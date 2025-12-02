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
exports.EmployeeController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const employee_service_1 = require("./employee.service");
const create_employee_dto_1 = require("./dto/create-employee.dto");
const update_employee_dto_1 = require("./dto/update-employee.dto");
const query_employee_dto_1 = require("./dto/query-employee.dto");
const get_allowed_fields_1 = require("../../../common/utils/get-allowed-fields");
const field_select_pipe_1 = require("../../../common/pipes/field-select.pipe");
const employee_entity_1 = require("./entities/employee.entity");
const typeorm_1 = require("typeorm");
let EmployeeController = class EmployeeController {
    employeeService;
    dataSource;
    constructor(employeeService, dataSource) {
        this.employeeService = employeeService;
        this.dataSource = dataSource;
    }
    async getSequenceNumber(isCustom, sequenceNumber) {
        try {
            const isCustomFlag = isCustom === 'true';
            const parsedSequence = sequenceNumber
                ? Number(sequenceNumber)
                : undefined;
            const result = await this.employeeService.findSequenceNumber(isCustomFlag, parsedSequence);
            return isCustomFlag
                ? {
                    isTaken: result,
                    sequenceNumber: parsedSequence,
                    message: result
                        ? 'Sequence number is already taken'
                        : 'Sequence number is available',
                }
                : {
                    sequenceNumber: result,
                    message: 'Next available system-generated sequence number',
                };
        }
        catch (error) {
            throw error;
        }
    }
    async findDashboardData() {
        try {
            return await this.employeeService.findDashboardData();
        }
        catch (error) {
            throw error;
        }
    }
    async create(createEmployeeDto) {
        try {
            const data = await this.employeeService.create(createEmployeeDto);
            return { message: 'successfully created.', data: data };
        }
        catch (error) {
            throw error;
        }
    }
    async getAll() {
        try {
            return await this.employeeService.getAll();
        }
        catch (error) {
            throw error;
        }
    }
    async findAll(query, fields) {
        try {
            const allowed = (0, get_allowed_fields_1.getAllowedFields)(employee_entity_1.Employee, this.dataSource);
            console.log(allowed, 111111111111);
            const pipe = new field_select_pipe_1.FieldSelectPipe(allowed);
            const selected = pipe.transform(fields);
            console.log(allowed, 111111111111, selected, query);
            return await this.employeeService.findAll(query, selected);
        }
        catch (error) {
            throw error;
        }
    }
    async findOne(id) {
        try {
            return await this.employeeService.findOne(id);
        }
        catch (error) {
            throw error;
        }
    }
    async update(id, updateEmployeeDto) {
        try {
            return await this.employeeService.update(id, updateEmployeeDto);
        }
        catch (error) {
            throw error;
        }
    }
    async remove(id) {
        try {
            return await this.employeeService.remove(id);
        }
        catch (error) {
            throw error;
        }
    }
};
exports.EmployeeController = EmployeeController;
__decorate([
    (0, common_1.Get)('sequence'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Query)('isCustom')),
    __param(1, (0, common_1.Query)('sequenceNumber')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], EmployeeController.prototype, "getSequenceNumber", null);
__decorate([
    (0, common_1.Get)("findDashboard"),
    openapi.ApiResponse({ status: 200 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], EmployeeController.prototype, "findDashboardData", null);
__decorate([
    (0, common_1.Post)(),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_employee_dto_1.CreateEmployeeDto]),
    __metadata("design:returntype", Promise)
], EmployeeController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    openapi.ApiResponse({ status: 200, type: [require("./entities/employee.entity").Employee] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], EmployeeController.prototype, "getAll", null);
__decorate([
    (0, common_1.Get)('/find'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Query)('fields')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_employee_dto_1.QueryEmployeeDto, String]),
    __metadata("design:returntype", Promise)
], EmployeeController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    openapi.ApiResponse({ status: 200, type: require("./entities/employee.entity").Employee }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EmployeeController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    openapi.ApiResponse({ status: 200, type: require("./entities/employee.entity").Employee }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_employee_dto_1.UpdateEmployeeDto]),
    __metadata("design:returntype", Promise)
], EmployeeController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EmployeeController.prototype, "remove", null);
exports.EmployeeController = EmployeeController = __decorate([
    (0, common_1.Controller)('employees'),
    __metadata("design:paramtypes", [employee_service_1.EmployeeService,
        typeorm_1.DataSource])
], EmployeeController);
//# sourceMappingURL=employee.controller.js.map