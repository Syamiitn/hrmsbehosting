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
exports.CreateSeparationDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const separation_entity_1 = require("../entities/separation.entity");
class CreateSeparationDto {
    employeeId;
    managerId;
    intendedDate;
    intendedLastWorkingDate;
    approvedLastWorkingDate;
    status;
    tenantId;
    reasonId;
    reasonNote;
    noticePeriodDays;
    noticePeriodStartDate;
    noticePeriodEndDate;
    assetStatus;
    changedBy;
    changedAt;
    remarks;
    finalizedBy;
    finalizedAt;
    isActive;
    hrId;
    type;
    ManagerApproval;
    hrApproval;
    category;
    supportingDetails;
    static _OPENAPI_METADATA_FACTORY() {
        return { employeeId: { required: true, type: () => String }, managerId: { required: false, type: () => String }, intendedDate: { required: true, type: () => String }, intendedLastWorkingDate: { required: true, type: () => String }, approvedLastWorkingDate: { required: false, type: () => String }, status: { required: false, enum: require("../entities/separation.entity").SeparationStatus }, tenantId: { required: false, type: () => String, pattern: "/^[0-9a-fA-F-]{36}$/" }, reasonId: { required: false, type: () => String, pattern: "/^[0-9a-fA-F-]{36}$/" }, reasonNote: { required: false, type: () => String, maxLength: 4000 }, noticePeriodDays: { required: false, type: () => Number, minimum: 0 }, noticePeriodStartDate: { required: false, type: () => String }, noticePeriodEndDate: { required: false, type: () => String }, assetStatus: { required: false, enum: require("../entities/separation.entity").AssetClearanceStatus }, changedBy: { required: false, type: () => String }, changedAt: { required: false, type: () => String }, remarks: { required: false, type: () => String, maxLength: 4000 }, finalizedBy: { required: false, type: () => String }, finalizedAt: { required: false, type: () => String }, isActive: { required: false, type: () => Boolean }, hrId: { required: false, type: () => String }, type: { required: false, enum: require("../entities/separation.entity").Types }, ManagerApproval: { required: false, type: () => Boolean }, hrApproval: { required: false, type: () => Boolean }, category: { required: false, type: () => String }, supportingDetails: { required: false, type: () => String } };
    }
}
exports.CreateSeparationDto = CreateSeparationDto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateSeparationDto.prototype, "employeeId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateSeparationDto.prototype, "managerId", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CreateSeparationDto.prototype, "intendedDate", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CreateSeparationDto.prototype, "intendedLastWorkingDate", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateSeparationDto.prototype, "approvedLastWorkingDate", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(separation_entity_1.SeparationStatus),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateSeparationDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^[0-9a-fA-F-]{36}$/),
    __metadata("design:type", String)
], CreateSeparationDto.prototype, "tenantId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^[0-9a-fA-F-]{36}$/),
    __metadata("design:type", String)
], CreateSeparationDto.prototype, "reasonId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(4000),
    __metadata("design:type", String)
], CreateSeparationDto.prototype, "reasonNote", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateSeparationDto.prototype, "noticePeriodDays", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateSeparationDto.prototype, "noticePeriodStartDate", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateSeparationDto.prototype, "noticePeriodEndDate", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(separation_entity_1.AssetClearanceStatus),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateSeparationDto.prototype, "assetStatus", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateSeparationDto.prototype, "changedBy", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateSeparationDto.prototype, "changedAt", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(4000),
    __metadata("design:type", String)
], CreateSeparationDto.prototype, "remarks", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateSeparationDto.prototype, "finalizedBy", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateSeparationDto.prototype, "finalizedAt", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateSeparationDto.prototype, "isActive", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateSeparationDto.prototype, "hrId", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(separation_entity_1.Types),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateSeparationDto.prototype, "type", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateSeparationDto.prototype, "ManagerApproval", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateSeparationDto.prototype, "hrApproval", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateSeparationDto.prototype, "category", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateSeparationDto.prototype, "supportingDetails", void 0);
//# sourceMappingURL=create-separation.dto.js.map