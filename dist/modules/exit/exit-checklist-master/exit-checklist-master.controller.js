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
exports.ExitChecklistMasterController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const exit_checklist_master_service_1 = require("./exit-checklist-master.service");
const create_exit_checklist_master_dto_1 = require("./dto/create-exit-checklist-master.dto");
const update_exit_checklist_master_dto_1 = require("./dto/update-exit-checklist-master.dto");
const query_exit_checklist_master_dto_1 = require("./dto/query-exit-checklist-master.dto");
let ExitChecklistMasterController = class ExitChecklistMasterController {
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
exports.ExitChecklistMasterController = ExitChecklistMasterController;
__decorate([
    (0, common_1.Post)(),
    openapi.ApiResponse({ status: 201, type: Object }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_exit_checklist_master_dto_1.CreateExitChecklistMasterDto]),
    __metadata("design:returntype", Promise)
], ExitChecklistMasterController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    openapi.ApiResponse({ status: 200, type: [require("./entities/exit-checklist-master.entity").ExitChecklistMaster] }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_exit_checklist_master_dto_1.QueryExitChecklistMasterDto]),
    __metadata("design:returntype", Promise)
], ExitChecklistMasterController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    openapi.ApiResponse({ status: 200, type: require("./entities/exit-checklist-master.entity").ExitChecklistMaster }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ExitChecklistMasterController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    openapi.ApiResponse({ status: 200, type: require("./entities/exit-checklist-master.entity").ExitChecklistMaster }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_exit_checklist_master_dto_1.UpdateExitChecklistMasterDto]),
    __metadata("design:returntype", Promise)
], ExitChecklistMasterController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(204),
    openapi.ApiResponse({ status: 204 }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ExitChecklistMasterController.prototype, "remove", null);
exports.ExitChecklistMasterController = ExitChecklistMasterController = __decorate([
    (0, common_1.Controller)('exit-checklist-masters'),
    (0, common_1.UsePipes)(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    })),
    __metadata("design:paramtypes", [exit_checklist_master_service_1.ExitChecklistMasterService])
], ExitChecklistMasterController);
//# sourceMappingURL=exit-checklist-master.controller.js.map