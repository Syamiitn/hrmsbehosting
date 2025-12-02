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
exports.LeaveTypeController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const leave_type_service_1 = require("./leave-type.service");
const create_leave_type_dto_1 = require("./dto/create-leave-type.dto");
const update_leave_type_dto_1 = require("./dto/update-leave-type.dto");
const query_leave_type_dto_1 = require("./dto/query-leave-type.dto");
let LeaveTypeController = class LeaveTypeController {
    service;
    constructor(service) {
        this.service = service;
    }
    async create(dto) {
        try {
            return await this.service.create(dto);
        }
        catch (err) {
            if (err.getStatus)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to create leave type');
        }
    }
    async findAll(query) {
        try {
            return await this.service.findAll(query);
        }
        catch (err) {
            if (err.getStatus)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to fetch leave types');
        }
    }
    async findOne(id) {
        try {
            return await this.service.findOne(id);
        }
        catch (err) {
            if (err.getStatus)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to fetch leave type');
        }
    }
    async update(id, dto) {
        try {
            return await this.service.update(id, dto);
        }
        catch (err) {
            if (err.getStatus)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to update leave type');
        }
    }
    async remove(id) {
        try {
            await this.service.remove(id);
        }
        catch (err) {
            if (err.getStatus)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to delete leave type');
        }
    }
};
exports.LeaveTypeController = LeaveTypeController;
__decorate([
    (0, common_1.Post)(),
    openapi.ApiResponse({ status: 201, type: require("./entities/leave-type.entity").LeaveType }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_leave_type_dto_1.CreateLeaveTypeDto]),
    __metadata("design:returntype", Promise)
], LeaveTypeController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    openapi.ApiResponse({ status: 200, type: [require("./entities/leave-type.entity").LeaveType] }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_leave_type_dto_1.QueryLeaveTypeDto]),
    __metadata("design:returntype", Promise)
], LeaveTypeController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    openapi.ApiResponse({ status: 200, type: require("./entities/leave-type.entity").LeaveType }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LeaveTypeController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    openapi.ApiResponse({ status: 200, type: require("./entities/leave-type.entity").LeaveType }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_leave_type_dto_1.UpdateLeaveTypeDto]),
    __metadata("design:returntype", Promise)
], LeaveTypeController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(204),
    openapi.ApiResponse({ status: 204 }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LeaveTypeController.prototype, "remove", null);
exports.LeaveTypeController = LeaveTypeController = __decorate([
    (0, common_1.Controller)('leave-types'),
    (0, common_1.UsePipes)(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    })),
    __metadata("design:paramtypes", [leave_type_service_1.LeaveTypeService])
], LeaveTypeController);
//# sourceMappingURL=leave-type.controller.js.map