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
exports.SeparationTaskController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const separation_task_service_1 = require("./separation-task.service");
const create_separation_task_dto_1 = require("./dto/create-separation-task.dto");
const update_separation_task_dto_1 = require("./dto/update-separation-task.dto");
const query_separation_task_dto_1 = require("./dto/query-separation-task.dto");
let SeparationTaskController = class SeparationTaskController {
    service;
    constructor(service) {
        this.service = service;
    }
    async createUnderSeparation(separationId, dto) {
        try {
            return await this.service.create({ ...dto, separationId });
        }
        catch (err) {
            throw err;
        }
    }
    async create(dto) {
        try {
            return await this.service.create(dto);
        }
        catch (err) {
            throw err;
        }
    }
    async findAllUnderSeparation(separationId, query) {
        try {
            return await this.service.findAll({ ...query, separationId });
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
    async findOneUnderSeparation(id) {
        try {
            return await this.service.findOne(id);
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
    async updateUnderSeparation(separationId, id, dto) {
        try {
            return await this.service.update(id, { ...dto, separationId });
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
    async removeUnderSeparation(id) {
        try {
            await this.service.remove(id);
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
    async complete(id, completedBy) {
        try {
            return await this.service.complete(id, completedBy);
        }
        catch (err) {
            throw err;
        }
    }
};
exports.SeparationTaskController = SeparationTaskController;
__decorate([
    (0, common_1.Post)('separations/:separationId/tasks'),
    openapi.ApiResponse({ status: 201, type: require("./entities/separation-task.entity").SeparationTask }),
    __param(0, (0, common_1.Param)('separationId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], SeparationTaskController.prototype, "createUnderSeparation", null);
__decorate([
    (0, common_1.Post)('separation-tasks'),
    openapi.ApiResponse({ status: 201, type: require("./entities/separation-task.entity").SeparationTask }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_separation_task_dto_1.CreateSeparationTaskDto]),
    __metadata("design:returntype", Promise)
], SeparationTaskController.prototype, "create", null);
__decorate([
    (0, common_1.Get)('separations/:separationId/tasks'),
    openapi.ApiResponse({ status: 200, type: [require("./entities/separation-task.entity").SeparationTask] }),
    __param(0, (0, common_1.Param)('separationId')),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, query_separation_task_dto_1.QuerySeparationTaskDto]),
    __metadata("design:returntype", Promise)
], SeparationTaskController.prototype, "findAllUnderSeparation", null);
__decorate([
    (0, common_1.Get)('separation-tasks'),
    openapi.ApiResponse({ status: 200, type: [require("./entities/separation-task.entity").SeparationTask] }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_separation_task_dto_1.QuerySeparationTaskDto]),
    __metadata("design:returntype", Promise)
], SeparationTaskController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('separations/:separationId/tasks/:id'),
    openapi.ApiResponse({ status: 200, type: require("./entities/separation-task.entity").SeparationTask }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SeparationTaskController.prototype, "findOneUnderSeparation", null);
__decorate([
    (0, common_1.Get)('separation-tasks/:id'),
    openapi.ApiResponse({ status: 200, type: require("./entities/separation-task.entity").SeparationTask }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SeparationTaskController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)('separations/:separationId/tasks/:id'),
    openapi.ApiResponse({ status: 200, type: require("./entities/separation-task.entity").SeparationTask }),
    __param(0, (0, common_1.Param)('separationId')),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, update_separation_task_dto_1.UpdateSeparationTaskDto]),
    __metadata("design:returntype", Promise)
], SeparationTaskController.prototype, "updateUnderSeparation", null);
__decorate([
    (0, common_1.Patch)('separation-tasks/:id'),
    openapi.ApiResponse({ status: 200, type: require("./entities/separation-task.entity").SeparationTask }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_separation_task_dto_1.UpdateSeparationTaskDto]),
    __metadata("design:returntype", Promise)
], SeparationTaskController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)('separations/:separationId/tasks/:id'),
    (0, common_1.HttpCode)(204),
    openapi.ApiResponse({ status: 204 }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SeparationTaskController.prototype, "removeUnderSeparation", null);
__decorate([
    (0, common_1.Delete)('separation-tasks/:id'),
    (0, common_1.HttpCode)(204),
    openapi.ApiResponse({ status: 204 }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SeparationTaskController.prototype, "remove", null);
__decorate([
    (0, common_1.Post)('separation-tasks/:id/complete'),
    openapi.ApiResponse({ status: 201, type: require("./entities/separation-task.entity").SeparationTask }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)('completedBy')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number]),
    __metadata("design:returntype", Promise)
], SeparationTaskController.prototype, "complete", null);
exports.SeparationTaskController = SeparationTaskController = __decorate([
    (0, common_1.Controller)(),
    (0, common_1.UsePipes)(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    })),
    __metadata("design:paramtypes", [separation_task_service_1.SeparationTaskService])
], SeparationTaskController);
//# sourceMappingURL=separation-task.controller.js.map