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
exports.OrganizationSettingsController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const organization_settings_service_1 = require("./organization-settings.service");
const create_organization_settings_dto_1 = require("./dto/create-organization-settings.dto");
const update_organization_settings_dto_1 = require("./dto/update-organization-settings.dto");
const query_organization_settings_dto_1 = require("./dto/query-organization-settings.dto");
let OrganizationSettingsController = class OrganizationSettingsController {
    service;
    constructor(service) {
        this.service = service;
    }
    async createUnderOrg(organizationId, dto) {
        try {
            return await this.service.create({ ...dto, organizationId });
        }
        catch (err) {
            throw err;
        }
    }
    async upsertUnderOrg(organizationId, dto) {
        try {
            return await this.service.upsertByOrganizationId(organizationId, dto);
        }
        catch (err) {
            throw err;
        }
    }
    async getUnderOrg(organizationId) {
        try {
            return await this.service.findByOrganizationId(organizationId);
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
exports.OrganizationSettingsController = OrganizationSettingsController;
__decorate([
    (0, common_1.Post)('organizations/:organizationId/settings'),
    openapi.ApiResponse({ status: 201, type: require("./entities/organization-settings.entity").OrganizationSettings }),
    __param(0, (0, common_1.Param)('organizationId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], OrganizationSettingsController.prototype, "createUnderOrg", null);
__decorate([
    (0, common_1.Patch)('organizations/:organizationId/settings'),
    openapi.ApiResponse({ status: 200, type: require("./entities/organization-settings.entity").OrganizationSettings }),
    __param(0, (0, common_1.Param)('organizationId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_organization_settings_dto_1.UpdateOrganizationSettingsDto]),
    __metadata("design:returntype", Promise)
], OrganizationSettingsController.prototype, "upsertUnderOrg", null);
__decorate([
    (0, common_1.Get)('organizations/:organizationId/settings'),
    openapi.ApiResponse({ status: 200, type: require("./entities/organization-settings.entity").OrganizationSettings }),
    __param(0, (0, common_1.Param)('organizationId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], OrganizationSettingsController.prototype, "getUnderOrg", null);
__decorate([
    (0, common_1.Post)('organization-settings'),
    openapi.ApiResponse({ status: 201, type: require("./entities/organization-settings.entity").OrganizationSettings }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_organization_settings_dto_1.CreateOrganizationSettingsDto]),
    __metadata("design:returntype", Promise)
], OrganizationSettingsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)('organization-settings'),
    openapi.ApiResponse({ status: 200, type: [require("./entities/organization-settings.entity").OrganizationSettings] }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_organization_settings_dto_1.QueryOrganizationSettingsDto]),
    __metadata("design:returntype", Promise)
], OrganizationSettingsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('organization-settings/:id'),
    openapi.ApiResponse({ status: 200, type: require("./entities/organization-settings.entity").OrganizationSettings }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], OrganizationSettingsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)('organization-settings/:id'),
    openapi.ApiResponse({ status: 200, type: require("./entities/organization-settings.entity").OrganizationSettings }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_organization_settings_dto_1.UpdateOrganizationSettingsDto]),
    __metadata("design:returntype", Promise)
], OrganizationSettingsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)('organization-settings/:id'),
    (0, common_1.HttpCode)(204),
    openapi.ApiResponse({ status: 204 }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], OrganizationSettingsController.prototype, "remove", null);
exports.OrganizationSettingsController = OrganizationSettingsController = __decorate([
    (0, common_1.Controller)(),
    (0, common_1.UsePipes)(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    })),
    __metadata("design:paramtypes", [organization_settings_service_1.OrganizationSettingsService])
], OrganizationSettingsController);
//# sourceMappingURL=organization-settings.controller.js.map