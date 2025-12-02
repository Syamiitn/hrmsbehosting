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
Object.defineProperty(exports, "__esModule", { value: true });
exports.QueryOrganizationSettingsDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const organization_settings_entity_1 = require("../entities/organization-settings.entity");
class QueryOrganizationSettingsDto {
    page;
    limit;
    organizationId;
    reportingCycle;
    updatedFrom;
    updatedTo;
    sortBy;
    sortOrder;
    static _OPENAPI_METADATA_FACTORY() {
        return { page: { required: false, type: () => Number, minimum: 1 }, limit: { required: false, type: () => Number, minimum: 1 }, organizationId: { required: false, type: () => String, pattern: "/^[0-9a-fA-F-]{36}$/" }, reportingCycle: { required: false, enum: require("../entities/organization-settings.entity").ReportingCycle }, updatedFrom: { required: false, type: () => String }, updatedTo: { required: false, type: () => String }, sortBy: { required: false, type: () => String, enum: ['updatedAt'] }, sortOrder: { required: false, type: () => Object, enum: ['ASC', 'DESC'] } };
    }
}
exports.QueryOrganizationSettingsDto = QueryOrganizationSettingsDto;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryOrganizationSettingsDto.prototype, "page", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryOrganizationSettingsDto.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^[0-9a-fA-F-]{36}$/),
    __metadata("design:type", String)
], QueryOrganizationSettingsDto.prototype, "organizationId", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(organization_settings_entity_1.ReportingCycle),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryOrganizationSettingsDto.prototype, "reportingCycle", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryOrganizationSettingsDto.prototype, "updatedFrom", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryOrganizationSettingsDto.prototype, "updatedTo", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['updatedAt']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryOrganizationSettingsDto.prototype, "sortBy", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['ASC', 'DESC']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryOrganizationSettingsDto.prototype, "sortOrder", void 0);
//# sourceMappingURL=query-organization-settings.dto.js.map