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
exports.CreatePolicyDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
class CompanyDto {
    organizationId;
    name;
    static _OPENAPI_METADATA_FACTORY() {
        return { organizationId: { required: false, type: () => String }, name: { required: false, type: () => String } };
    }
}
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CompanyDto.prototype, "organizationId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CompanyDto.prototype, "name", void 0);
const toBoolean = ({ value }) => {
    if (typeof value === 'boolean')
        return value;
    if (typeof value === 'string')
        return ['true', '1', 'yes', 'on'].includes(value.toLowerCase());
    return undefined;
};
class CreatePolicyDto {
    policyCode;
    id;
    title;
    description;
    category;
    documentUrl;
    version;
    effectiveFrom;
    effectiveTo;
    isMandatory;
    isActive;
    visibleToRoles;
    createdByUserId;
    companies;
    static _OPENAPI_METADATA_FACTORY() {
        return { policyCode: { required: true, type: () => String, maxLength: 40, pattern: "/^[A-Za-z0-9_-]+$/" }, id: { required: false, type: () => String }, title: { required: true, type: () => String, maxLength: 160 }, description: { required: false, type: () => String, maxLength: 4000 }, category: { required: false, type: () => String }, documentUrl: { required: false, type: () => String, maxLength: 4000 }, version: { required: false, type: () => String, maxLength: 20 }, effectiveFrom: { required: false, type: () => String }, effectiveTo: { required: false, type: () => String }, isMandatory: { required: false, type: () => Boolean }, isActive: { required: false, type: () => Boolean }, visibleToRoles: { required: false, type: () => [String], maxItems: 50 }, createdByUserId: { required: false, type: () => String, maxLength: 255 }, companies: { required: false, type: () => [CompanyDto] } };
    }
}
exports.CreatePolicyDto = CreatePolicyDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(40),
    (0, class_validator_1.Matches)(/^[A-Za-z0-9_-]+$/),
    __metadata("design:type", String)
], CreatePolicyDto.prototype, "policyCode", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreatePolicyDto.prototype, "id", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(160),
    __metadata("design:type", String)
], CreatePolicyDto.prototype, "title", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(4000),
    __metadata("design:type", String)
], CreatePolicyDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreatePolicyDto.prototype, "category", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(4000),
    __metadata("design:type", String)
], CreatePolicyDto.prototype, "documentUrl", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(20),
    __metadata("design:type", String)
], CreatePolicyDto.prototype, "version", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreatePolicyDto.prototype, "effectiveFrom", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreatePolicyDto.prototype, "effectiveTo", void 0);
__decorate([
    (0, class_transformer_1.Transform)(toBoolean),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreatePolicyDto.prototype, "isMandatory", void 0);
__decorate([
    (0, class_transformer_1.Transform)(toBoolean),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreatePolicyDto.prototype, "isActive", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    (0, class_validator_1.ArrayMaxSize)(50),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], CreatePolicyDto.prototype, "visibleToRoles", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], CreatePolicyDto.prototype, "createdByUserId", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => CompanyDto),
    __metadata("design:type", Array)
], CreatePolicyDto.prototype, "companies", void 0);
//# sourceMappingURL=create-policy.dto.js.map