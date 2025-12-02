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
exports.CreateOrganizationDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const toBoolean = ({ value }) => {
    if (typeof value === 'boolean')
        return value;
    if (typeof value === 'string')
        return ['true', '1', 'yes', 'on'].includes(value.toLowerCase());
    return undefined;
};
class CreateOrganizationDto {
    orgCode;
    orgName;
    legalEntityName;
    domainName;
    industryType;
    countryName;
    stateName;
    cityName;
    defaultCurrency;
    defaultTimezone;
    defaultLanguage;
    logoUrl;
    contactEmail;
    contactPhone;
    groupId;
    isActive;
    createdByUserId;
    static _OPENAPI_METADATA_FACTORY() {
        return { orgCode: { required: true, type: () => String, maxLength: 40, pattern: "/^[A-Za-z0-9_-]+$/" }, orgName: { required: true, type: () => String, maxLength: 120 }, legalEntityName: { required: false, type: () => String, maxLength: 160 }, domainName: { required: false, type: () => String, maxLength: 100, pattern: "/^(?!-)([A-Za-z0-9-]+\\.)+[A-Za-z]{2,}$/" }, industryType: { required: false, type: () => String, maxLength: 80 }, countryName: { required: false, type: () => String, maxLength: 80 }, stateName: { required: false, type: () => String, maxLength: 80 }, cityName: { required: false, type: () => String, maxLength: 80 }, defaultCurrency: { required: false, type: () => String, maxLength: 10, pattern: "/^[A-Z]{3}|[A-Za-z0-9]{1,10}$/" }, defaultTimezone: { required: false, type: () => String, maxLength: 50 }, defaultLanguage: { required: false, type: () => String, maxLength: 20 }, logoUrl: { required: false, type: () => String, maxLength: 4000 }, contactEmail: { required: false, type: () => String, maxLength: 160, format: "email" }, contactPhone: { required: false, type: () => String, maxLength: 20, pattern: "/^[0-9+()\\-\\s]{6,20}$/" }, groupId: { required: false, type: () => String, pattern: "/^[0-9a-fA-F-]{36}$/" }, isActive: { required: false, type: () => Boolean }, createdByUserId: { required: false, type: () => String, maxLength: 255 } };
    }
}
exports.CreateOrganizationDto = CreateOrganizationDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(40),
    (0, class_validator_1.Matches)(/^[A-Za-z0-9_-]+$/),
    __metadata("design:type", String)
], CreateOrganizationDto.prototype, "orgCode", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(120),
    __metadata("design:type", String)
], CreateOrganizationDto.prototype, "orgName", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(160),
    __metadata("design:type", String)
], CreateOrganizationDto.prototype, "legalEntityName", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(100),
    (0, class_validator_1.Matches)(/^(?!-)([A-Za-z0-9-]+\.)+[A-Za-z]{2,}$/),
    __metadata("design:type", String)
], CreateOrganizationDto.prototype, "domainName", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(80),
    __metadata("design:type", String)
], CreateOrganizationDto.prototype, "industryType", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(80),
    __metadata("design:type", String)
], CreateOrganizationDto.prototype, "countryName", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(80),
    __metadata("design:type", String)
], CreateOrganizationDto.prototype, "stateName", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(80),
    __metadata("design:type", String)
], CreateOrganizationDto.prototype, "cityName", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(10),
    (0, class_validator_1.Matches)(/^[A-Z]{3}|[A-Za-z0-9]{1,10}$/),
    __metadata("design:type", String)
], CreateOrganizationDto.prototype, "defaultCurrency", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(50),
    __metadata("design:type", String)
], CreateOrganizationDto.prototype, "defaultTimezone", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(20),
    __metadata("design:type", String)
], CreateOrganizationDto.prototype, "defaultLanguage", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(4000),
    __metadata("design:type", String)
], CreateOrganizationDto.prototype, "logoUrl", void 0);
__decorate([
    (0, class_validator_1.IsEmail)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(160),
    __metadata("design:type", String)
], CreateOrganizationDto.prototype, "contactEmail", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(20),
    (0, class_validator_1.Matches)(/^[0-9+()\-\s]{6,20}$/),
    __metadata("design:type", String)
], CreateOrganizationDto.prototype, "contactPhone", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^[0-9a-fA-F-]{36}$/),
    __metadata("design:type", String)
], CreateOrganizationDto.prototype, "groupId", void 0);
__decorate([
    (0, class_transformer_1.Transform)(toBoolean),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateOrganizationDto.prototype, "isActive", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], CreateOrganizationDto.prototype, "createdByUserId", void 0);
//# sourceMappingURL=create-organization.dto.js.map