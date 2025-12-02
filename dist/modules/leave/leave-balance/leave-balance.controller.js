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
exports.LeaveBalanceController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const leave_balance_service_1 = require("./leave-balance.service");
const create_leave_balance_dto_1 = require("./dto/create-leave-balance.dto");
const update_leave_balance_dto_1 = require("./dto/update-leave-balance.dto");
const query_leave_balance_dto_1 = require("./dto/query-leave-balance.dto");
const typeorm_1 = require("typeorm");
const adjust_leave_balance_dto_1 = require("./dto/adjust-leave-balance.dto");
const convert_leave_balance_dto_1 = require("./dto/convert-leave-balance.dto");
const common_2 = require("@nestjs/common");
let LeaveBalanceController = class LeaveBalanceController {
    service;
    dataSource;
    constructor(service, dataSource) {
        this.service = service;
        this.dataSource = dataSource;
    }
    create(dto) {
        try {
            return this.service.create(dto);
        }
        catch (err) {
            throw err;
        }
    }
    find() {
        try {
            return this.service.find();
        }
        catch (err) {
            throw err;
        }
    }
    async findAll(query, req) {
        try {
            if (req.user?.role === 'hr') {
                query.hrId = req.user.id;
            }
            return await this.service.findAll(query);
        }
        catch (err) {
            throw err;
        }
    }
    findOne(id) {
        try {
            return this.service.findOne(id);
        }
        catch (err) {
            throw err;
        }
    }
    update(dto) {
        try {
            return this.service.update(dto);
        }
        catch (err) {
            throw err;
        }
    }
    remove(id) {
        try {
            return this.service.remove(id);
        }
        catch (err) {
            throw err;
        }
    }
    async adjustLeaveBalance(dto) {
        try {
            return await this.service.adjustBalance(dto);
        }
        catch (err) {
            throw err;
        }
    }
    convertLeaveBalance(dto) {
        try {
            return this.service.convert(dto);
        }
        catch (err) {
            throw err;
        }
    }
    async getTeamSummary(managerId) {
        return this.service.getTeamSummary(managerId);
    }
};
exports.LeaveBalanceController = LeaveBalanceController;
__decorate([
    (0, common_1.Post)(),
    openapi.ApiResponse({ status: 201, type: require("./entities/leave-balance.entity").LeaveBalance }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_leave_balance_dto_1.CreateLeaveBalanceDto]),
    __metadata("design:returntype", void 0)
], LeaveBalanceController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    openapi.ApiResponse({ status: 200, type: [require("./entities/leave-balance.entity").LeaveBalance] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], LeaveBalanceController.prototype, "find", null);
__decorate([
    (0, common_1.Get)("findAll"),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_2.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_leave_balance_dto_1.QueryLeaveBalanceDto, Object]),
    __metadata("design:returntype", Promise)
], LeaveBalanceController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], LeaveBalanceController.prototype, "findOne", null);
__decorate([
    (0, common_1.Put)(),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [update_leave_balance_dto_1.UpdateLeaveBalanceDto]),
    __metadata("design:returntype", void 0)
], LeaveBalanceController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], LeaveBalanceController.prototype, "remove", null);
__decorate([
    (0, common_1.Patch)('adjust'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [adjust_leave_balance_dto_1.AdjustLeaveBalanceDto]),
    __metadata("design:returntype", Promise)
], LeaveBalanceController.prototype, "adjustLeaveBalance", null);
__decorate([
    (0, common_1.Patch)('convert'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [convert_leave_balance_dto_1.ConvertLeaveBalanceDto]),
    __metadata("design:returntype", void 0)
], LeaveBalanceController.prototype, "convertLeaveBalance", null);
__decorate([
    (0, common_1.Get)('team-summary/:managerId'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('managerId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LeaveBalanceController.prototype, "getTeamSummary", null);
exports.LeaveBalanceController = LeaveBalanceController = __decorate([
    (0, common_1.Controller)('leave-balances'),
    __metadata("design:paramtypes", [leave_balance_service_1.LeaveBalanceService,
        typeorm_1.DataSource])
], LeaveBalanceController);
//# sourceMappingURL=leave-balance.controller.js.map