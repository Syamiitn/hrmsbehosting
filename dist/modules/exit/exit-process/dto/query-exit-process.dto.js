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
exports.QueryExitProcessDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const exit_process_entity_1 = require("../entities/exit-process.entity");
class QueryExitProcessDto {
    page;
    limit;
    employeeId;
    status;
    assetsCleared;
    financeCleared;
    itCleared;
    hrCleared;
    managerCleared;
    isActive;
    search;
    startFrom;
    startTo;
    plannedFrom;
    plannedTo;
    actualFrom;
    actualTo;
    sortBy;
    sortOrder;
    static _OPENAPI_METADATA_FACTORY() {
        return { page: { required: false, type: () => Number, minimum: 1 }, limit: { required: false, type: () => Number, minimum: 1 }, employeeId: { required: false, type: () => String }, status: { required: false, enum: require("../entities/exit-process.entity").ExitProcessStatus }, assetsCleared: { required: false, type: () => Boolean }, financeCleared: { required: false, type: () => Boolean }, itCleared: { required: false, type: () => Boolean }, hrCleared: { required: false, type: () => Boolean }, managerCleared: { required: false, type: () => Boolean }, isActive: { required: false, type: () => Boolean }, search: { required: false, type: () => String, maxLength: 120 }, startFrom: { required: false, type: () => String }, startTo: { required: false, type: () => String }, plannedFrom: { required: false, type: () => String }, plannedTo: { required: false, type: () => String }, actualFrom: { required: false, type: () => String }, actualTo: { required: false, type: () => String }, sortBy: { required: false, type: () => Object, enum: ['createdAt', 'startDate', 'plannedExitDate'] }, sortOrder: { required: false, type: () => Object, enum: ['ASC', 'DESC'] } };
    }
}
exports.QueryExitProcessDto = QueryExitProcessDto;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryExitProcessDto.prototype, "page", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryExitProcessDto.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryExitProcessDto.prototype, "employeeId", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(exit_process_entity_1.ExitProcessStatus),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryExitProcessDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], QueryExitProcessDto.prototype, "assetsCleared", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], QueryExitProcessDto.prototype, "financeCleared", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], QueryExitProcessDto.prototype, "itCleared", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], QueryExitProcessDto.prototype, "hrCleared", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], QueryExitProcessDto.prototype, "managerCleared", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], QueryExitProcessDto.prototype, "isActive", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(120),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryExitProcessDto.prototype, "search", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryExitProcessDto.prototype, "startFrom", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryExitProcessDto.prototype, "startTo", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryExitProcessDto.prototype, "plannedFrom", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryExitProcessDto.prototype, "plannedTo", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryExitProcessDto.prototype, "actualFrom", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryExitProcessDto.prototype, "actualTo", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['createdAt', 'startDate', 'plannedExitDate']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryExitProcessDto.prototype, "sortBy", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['ASC', 'DESC']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryExitProcessDto.prototype, "sortOrder", void 0);
//# sourceMappingURL=query-exit-process.dto.js.map