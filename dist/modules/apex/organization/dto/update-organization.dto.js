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
exports.UpdateOrganizationDto = void 0;
const openapi = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
class OrgInfoDto {
    orgName;
    legalEntityName;
    contactEmail;
    contactNumber;
    country;
    type;
    static _OPENAPI_METADATA_FACTORY() {
        return { orgName: { required: false, type: () => String }, legalEntityName: { required: false, type: () => String }, contactEmail: { required: false, type: () => String }, contactNumber: { required: false, type: () => String }, country: { required: false, type: () => String }, type: { required: false, type: () => String } };
    }
}
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], OrgInfoDto.prototype, "orgName", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], OrgInfoDto.prototype, "legalEntityName", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], OrgInfoDto.prototype, "contactEmail", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], OrgInfoDto.prototype, "contactNumber", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], OrgInfoDto.prototype, "country", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], OrgInfoDto.prototype, "type", void 0);
class RegistrationDto {
    cin;
    gstin;
    pan;
    tan;
    currency;
    timezone;
    static _OPENAPI_METADATA_FACTORY() {
        return { cin: { required: false, type: () => String }, gstin: { required: false, type: () => String }, pan: { required: false, type: () => String }, tan: { required: false, type: () => String }, currency: { required: false, type: () => String }, timezone: { required: false, type: () => String } };
    }
}
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], RegistrationDto.prototype, "cin", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], RegistrationDto.prototype, "gstin", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], RegistrationDto.prototype, "pan", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], RegistrationDto.prototype, "tan", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], RegistrationDto.prototype, "currency", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], RegistrationDto.prototype, "timezone", void 0);
class StatutoryDto {
    esi;
    pfEpf;
    gratuity;
    includeHolidays;
    static _OPENAPI_METADATA_FACTORY() {
        return { esi: { required: false, type: () => Boolean }, pfEpf: { required: false, type: () => Boolean }, gratuity: { required: false, type: () => Boolean }, includeHolidays: { required: false, type: () => Boolean } };
    }
}
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], StatutoryDto.prototype, "esi", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], StatutoryDto.prototype, "pfEpf", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], StatutoryDto.prototype, "gratuity", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], StatutoryDto.prototype, "includeHolidays", void 0);
class DocumentsDto {
    required;
    additional;
    static _OPENAPI_METADATA_FACTORY() {
        return { required: { required: false, type: () => Object }, additional: { required: false, type: () => [String] } };
    }
}
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], DocumentsDto.prototype, "required", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], DocumentsDto.prototype, "additional", void 0);
class UpdateOrganizationDto {
    orgInfo;
    registration;
    statutory;
    documents;
    static _OPENAPI_METADATA_FACTORY() {
        return { orgInfo: { required: false, type: () => OrgInfoDto }, registration: { required: false, type: () => RegistrationDto }, statutory: { required: false, type: () => StatutoryDto }, documents: { required: false, type: () => DocumentsDto } };
    }
}
exports.UpdateOrganizationDto = UpdateOrganizationDto;
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => OrgInfoDto),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", OrgInfoDto)
], UpdateOrganizationDto.prototype, "orgInfo", void 0);
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => RegistrationDto),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", RegistrationDto)
], UpdateOrganizationDto.prototype, "registration", void 0);
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => StatutoryDto),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", StatutoryDto)
], UpdateOrganizationDto.prototype, "statutory", void 0);
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => DocumentsDto),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", DocumentsDto)
], UpdateOrganizationDto.prototype, "documents", void 0);
//# sourceMappingURL=update-organization.dto.js.map