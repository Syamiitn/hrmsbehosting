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
exports.CreateOrganizationSettingsDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const organization_settings_entity_1 = require("../entities/organization-settings.entity");
const toBoolean = ({ value }) => {
    if (typeof value === 'boolean')
        return value;
    if (typeof value === 'string')
        return ['true', '1', 'yes', 'on'].includes(value.toLowerCase());
    return undefined;
};
class CreateOrganizationSettingsDto {
    organizationId;
    workingDaysCsv;
    weekStartDay;
    fiscalYearStartDate;
    fiscalYearEndDate;
    defaultLeavePolicyId;
    defaultShiftId;
    isTwoFactorRequired;
    isAuditTrailEnabled;
    isGdprCompliant;
    dataRetentionDays;
    reportingCycle;
    lastSyncTimestamp;
    updatedByUserId;
    static _OPENAPI_METADATA_FACTORY() {
        return { organizationId: { required: true, type: () => String, pattern: "/^[0-9a-fA-F-]{36}$/" }, workingDaysCsv: { required: false, type: () => String, maxLength: 30, pattern: "/^(?:MON|TUE|WED|THU|FRI|SAT|SUN)(?:,(?:MON|TUE|WED|THU|FRI|SAT|SUN)){0,6}$/" }, weekStartDay: { required: false, type: () => String, maxLength: 10, pattern: "/^(MONDAY|TUESDAY|WEDNESDAY|THURSDAY|FRIDAY|SATURDAY|SUNDAY)$/" }, fiscalYearStartDate: { required: false, type: () => String }, fiscalYearEndDate: { required: false, type: () => String }, defaultLeavePolicyId: { required: false, type: () => String, pattern: "/^[0-9a-fA-F-]{36}$/" }, defaultShiftId: { required: false, type: () => String, pattern: "/^[0-9a-fA-F-]{36}$/" }, isTwoFactorRequired: { required: false, type: () => Boolean }, isAuditTrailEnabled: { required: false, type: () => Boolean }, isGdprCompliant: { required: false, type: () => Boolean }, dataRetentionDays: { required: false, type: () => Number, minimum: 0 }, reportingCycle: { required: false, enum: require("../entities/organization-settings.entity").ReportingCycle }, lastSyncTimestamp: { required: false, type: () => String }, updatedByUserId: { required: false, type: () => String } };
    }
}
exports.CreateOrganizationSettingsDto = CreateOrganizationSettingsDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.Matches)(/^[0-9a-fA-F-]{36}$/),
    __metadata("design:type", String)
], CreateOrganizationSettingsDto.prototype, "organizationId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(30),
    (0, class_validator_1.Matches)(/^(?:MON|TUE|WED|THU|FRI|SAT|SUN)(?:,(?:MON|TUE|WED|THU|FRI|SAT|SUN)){0,6}$/),
    __metadata("design:type", String)
], CreateOrganizationSettingsDto.prototype, "workingDaysCsv", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(10),
    (0, class_validator_1.Matches)(/^(MONDAY|TUESDAY|WEDNESDAY|THURSDAY|FRIDAY|SATURDAY|SUNDAY)$/),
    __metadata("design:type", String)
], CreateOrganizationSettingsDto.prototype, "weekStartDay", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateOrganizationSettingsDto.prototype, "fiscalYearStartDate", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateOrganizationSettingsDto.prototype, "fiscalYearEndDate", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^[0-9a-fA-F-]{36}$/),
    __metadata("design:type", String)
], CreateOrganizationSettingsDto.prototype, "defaultLeavePolicyId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^[0-9a-fA-F-]{36}$/),
    __metadata("design:type", String)
], CreateOrganizationSettingsDto.prototype, "defaultShiftId", void 0);
__decorate([
    (0, class_transformer_1.Transform)(toBoolean),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateOrganizationSettingsDto.prototype, "isTwoFactorRequired", void 0);
__decorate([
    (0, class_transformer_1.Transform)(toBoolean),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateOrganizationSettingsDto.prototype, "isAuditTrailEnabled", void 0);
__decorate([
    (0, class_transformer_1.Transform)(toBoolean),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateOrganizationSettingsDto.prototype, "isGdprCompliant", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateOrganizationSettingsDto.prototype, "dataRetentionDays", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(organization_settings_entity_1.ReportingCycle),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateOrganizationSettingsDto.prototype, "reportingCycle", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateOrganizationSettingsDto.prototype, "lastSyncTimestamp", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateOrganizationSettingsDto.prototype, "updatedByUserId", void 0);
//# sourceMappingURL=create-organization-settings.dto.js.map