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
exports.LeaveRequestController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const leave_request_service_1 = require("./leave-request.service");
const create_leave_request_dto_1 = require("./dto/create-leave-request.dto");
const update_leave_request_dto_1 = require("./dto/update-leave-request.dto");
const query_leave_request_dto_1 = require("./dto/query-leave-request.dto");
const overlap_resolver_service_1 = require("./overlap/overlap-resolver.service");
const overlap_apply_dto_1 = require("./overlap/dto/overlap-apply.dto");
let LeaveRequestController = class LeaveRequestController {
    service;
    overlapResolver;
    constructor(service, overlapResolver) {
        this.service = service;
        this.overlapResolver = overlapResolver;
    }
    async create(dto) {
        try {
            return await this.service.create(dto);
        }
        catch (err) {
            if (err.getStatus)
                throw err;
            throw new common_1.InternalServerErrorException('Unexpected error creating leave request');
        }
    }
    getOverlaps(hrId) {
        return this.overlapResolver.findOverlappingRequests(hrId);
    }
    async findAll(query) {
        try {
            return await this.service.findAll(query);
        }
        catch (err) {
            if (err.getStatus)
                throw err;
            throw new common_1.InternalServerErrorException('Unexpected error fetching leave requests');
        }
    }
    async findOne(id) {
        try {
            return await this.service.findOne(id);
        }
        catch (err) {
            if (err.getStatus)
                throw err;
            throw new common_1.InternalServerErrorException('Unexpected error fetching leave request');
        }
    }
    async update(id, dto) {
        try {
            return await this.service.update(id, dto);
        }
        catch (err) {
            if (err.getStatus)
                throw err;
            throw new common_1.InternalServerErrorException('Unexpected error updating leave request');
        }
    }
    async remove(id) {
        try {
            await this.service.remove(id);
        }
        catch (err) {
            if (err.getStatus)
                throw err;
            throw new common_1.InternalServerErrorException('Unexpected error deleting leave request');
        }
    }
    async getByEmployee(employeeId) {
        try {
            return await this.service.findByEmployeeId(employeeId);
        }
        catch (err) {
            if (err.getStatus)
                throw err;
            throw new common_1.InternalServerErrorException('Unexpected error fetching employee leave requests');
        }
    }
    async getByManager(managerId, status) {
        try {
            return await this.service.findByManagerId(managerId, status);
        }
        catch (err) {
            if (err.getStatus)
                throw err;
            throw new common_1.InternalServerErrorException('Unexpected error fetching manager leave requests');
        }
    }
    previewOverlap(id) {
        return this.overlapResolver.preview(id);
    }
    resolveOverlap(id, dto) {
        return this.overlapResolver.apply(id, dto);
    }
};
exports.LeaveRequestController = LeaveRequestController;
__decorate([
    openapi.ApiOperation({ summary: "\u2705 Create Leave Request" }),
    (0, common_1.Post)(),
    openapi.ApiResponse({ status: 201, type: Object }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_leave_request_dto_1.CreateLeaveRequestDto]),
    __metadata("design:returntype", Promise)
], LeaveRequestController.prototype, "create", null);
__decorate([
    (0, common_1.Get)('overlaps'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)('hrId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], LeaveRequestController.prototype, "getOverlaps", null);
__decorate([
    openapi.ApiOperation({ summary: "\u2705 Get All Leave Requests (supports filters)" }),
    (0, common_1.Get)(),
    openapi.ApiResponse({ status: 200, type: [Object] }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_leave_request_dto_1.QueryLeaveRequestDto]),
    __metadata("design:returntype", Promise)
], LeaveRequestController.prototype, "findAll", null);
__decorate([
    openapi.ApiOperation({ summary: "\u2705 Get Single Leave Request by ID" }),
    (0, common_1.Get)(':id'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LeaveRequestController.prototype, "findOne", null);
__decorate([
    openapi.ApiOperation({ summary: "\u2705 Update Leave Request" }),
    (0, common_1.Patch)(':id'),
    openapi.ApiResponse({ status: 200, type: require("./entities/leave-request.entity").LeaveRequest }),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_leave_request_dto_1.UpdateLeaveRequestDto]),
    __metadata("design:returntype", Promise)
], LeaveRequestController.prototype, "update", null);
__decorate([
    openapi.ApiOperation({ summary: "\u2705 Delete Leave Request" }),
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(204),
    openapi.ApiResponse({ status: 204 }),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LeaveRequestController.prototype, "remove", null);
__decorate([
    openapi.ApiOperation({ summary: "\u2705 Get Leave Requests by Employee ID" }),
    (0, common_1.Get)('employee/:employeeId'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('employeeId', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LeaveRequestController.prototype, "getByEmployee", null);
__decorate([
    openapi.ApiOperation({ summary: "Get Leave Requests under a Manager" }),
    (0, common_1.Get)('manager/:managerId'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('managerId', common_1.ParseUUIDPipe)),
    __param(1, (0, common_1.Query)('status')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], LeaveRequestController.prototype, "getByManager", null);
__decorate([
    (0, common_1.Post)('overlap/preview/:id'),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], LeaveRequestController.prototype, "previewOverlap", null);
__decorate([
    (0, common_1.Post)(':id/resolve-overlap'),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, overlap_apply_dto_1.OverlapApplyDto]),
    __metadata("design:returntype", void 0)
], LeaveRequestController.prototype, "resolveOverlap", null);
exports.LeaveRequestController = LeaveRequestController = __decorate([
    (0, common_1.Controller)('leave-requests'),
    (0, common_1.UsePipes)(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    })),
    __metadata("design:paramtypes", [leave_request_service_1.LeaveRequestService,
        overlap_resolver_service_1.OverlapResolverService])
], LeaveRequestController);
//# sourceMappingURL=leave-request.controller.js.map