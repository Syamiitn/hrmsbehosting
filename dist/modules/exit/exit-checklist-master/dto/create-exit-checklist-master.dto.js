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
exports.CreateExitChecklistMasterDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
class CreateExitChecklistMasterDto {
    name;
    code;
    category;
    description;
    isMandatory;
    requiresAssetClearance;
    requiresFinanceClearance;
    requiresItClearance;
    requiresHrInterview;
    defaultAssigneeId;
    estimatedDays;
    isActive;
    static _OPENAPI_METADATA_FACTORY() {
        return { name: { required: true, type: () => String, maxLength: 160 }, code: { required: false, type: () => String, maxLength: 40, pattern: "/^[A-Za-z0-9_-]{2,40}$/" }, category: { required: false, type: () => String, maxLength: 80 }, description: { required: false, type: () => String, maxLength: 2000 }, isMandatory: { required: false, type: () => Boolean }, requiresAssetClearance: { required: false, type: () => Boolean }, requiresFinanceClearance: { required: false, type: () => Boolean }, requiresItClearance: { required: false, type: () => Boolean }, requiresHrInterview: { required: false, type: () => Boolean }, defaultAssigneeId: { required: false, type: () => String }, estimatedDays: { required: false, type: () => Number, minimum: 0, maximum: 3650 }, isActive: { required: false, type: () => Boolean } };
    }
}
exports.CreateExitChecklistMasterDto = CreateExitChecklistMasterDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(160),
    __metadata("design:type", String)
], CreateExitChecklistMasterDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(40),
    (0, class_validator_1.Matches)(/^[A-Za-z0-9_-]{2,40}$/),
    __metadata("design:type", String)
], CreateExitChecklistMasterDto.prototype, "code", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(80),
    __metadata("design:type", String)
], CreateExitChecklistMasterDto.prototype, "category", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(2000),
    __metadata("design:type", String)
], CreateExitChecklistMasterDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateExitChecklistMasterDto.prototype, "isMandatory", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateExitChecklistMasterDto.prototype, "requiresAssetClearance", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateExitChecklistMasterDto.prototype, "requiresFinanceClearance", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateExitChecklistMasterDto.prototype, "requiresItClearance", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateExitChecklistMasterDto.prototype, "requiresHrInterview", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateExitChecklistMasterDto.prototype, "defaultAssigneeId", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(3650),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateExitChecklistMasterDto.prototype, "estimatedDays", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateExitChecklistMasterDto.prototype, "isActive", void 0);
//# sourceMappingURL=create-exit-checklist-master.dto.js.map