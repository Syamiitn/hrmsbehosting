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
exports.OrganizationSettings = exports.ReportingCycle = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const organization_entity_1 = require("../../organization/entities/organization.entity");
const user_entity_1 = require("../../user/entities/user.entity");
const uuid_util_1 = require("../../../../common/utils/uuid.util");
var ReportingCycle;
(function (ReportingCycle) {
    ReportingCycle["MONTHLY"] = "monthly";
    ReportingCycle["QUARTERLY"] = "quarterly";
    ReportingCycle["YEARLY"] = "yearly";
})(ReportingCycle || (exports.ReportingCycle = ReportingCycle = {}));
let OrganizationSettings = class OrganizationSettings {
    id;
    assignUuid() {
        this.id = (0, uuid_util_1.generateUuidV7)();
    }
    organizationId;
    organization;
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
    updatedByUser;
    updatedAt;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, organizationId: { required: true, type: () => String }, organization: { required: false, type: () => require("../../organization/entities/organization.entity").Organization }, workingDaysCsv: { required: true, type: () => String }, weekStartDay: { required: true, type: () => String }, fiscalYearStartDate: { required: false, type: () => String, nullable: true }, fiscalYearEndDate: { required: false, type: () => String, nullable: true }, defaultLeavePolicyId: { required: false, type: () => String, nullable: true }, defaultShiftId: { required: false, type: () => String, nullable: true }, isTwoFactorRequired: { required: true, type: () => Boolean }, isAuditTrailEnabled: { required: true, type: () => Boolean }, isGdprCompliant: { required: true, type: () => Boolean }, dataRetentionDays: { required: false, type: () => Number, nullable: true }, reportingCycle: { required: true, enum: require("./organization-settings.entity").ReportingCycle }, lastSyncTimestamp: { required: false, type: () => Date, nullable: true }, updatedByUserId: { required: false, type: () => String, nullable: true }, updatedByUser: { required: false, type: () => require("../../user/entities/user.entity").User, nullable: true }, updatedAt: { required: true, type: () => Date } };
    }
};
exports.OrganizationSettings = OrganizationSettings;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], OrganizationSettings.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], OrganizationSettings.prototype, "assignUuid", null);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], OrganizationSettings.prototype, "organizationId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => organization_entity_1.Organization, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'organizationId' }),
    __metadata("design:type", organization_entity_1.Organization)
], OrganizationSettings.prototype, "organization", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 30, default: 'MON,TUE,WED,THU,FRI' }),
    __metadata("design:type", String)
], OrganizationSettings.prototype, "workingDaysCsv", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 10, default: 'MONDAY' }),
    __metadata("design:type", String)
], OrganizationSettings.prototype, "weekStartDay", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], OrganizationSettings.prototype, "fiscalYearStartDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], OrganizationSettings.prototype, "fiscalYearEndDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], OrganizationSettings.prototype, "defaultLeavePolicyId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], OrganizationSettings.prototype, "defaultShiftId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], OrganizationSettings.prototype, "isTwoFactorRequired", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], OrganizationSettings.prototype, "isAuditTrailEnabled", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], OrganizationSettings.prototype, "isGdprCompliant", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', nullable: true }),
    __metadata("design:type", Object)
], OrganizationSettings.prototype, "dataRetentionDays", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: ReportingCycle,
        default: ReportingCycle.MONTHLY,
    }),
    __metadata("design:type", String)
], OrganizationSettings.prototype, "reportingCycle", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Object)
], OrganizationSettings.prototype, "lastSyncTimestamp", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], OrganizationSettings.prototype, "updatedByUserId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, { onDelete: 'SET NULL', nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'updatedByUserId' }),
    __metadata("design:type", Object)
], OrganizationSettings.prototype, "updatedByUser", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], OrganizationSettings.prototype, "updatedAt", void 0);
exports.OrganizationSettings = OrganizationSettings = __decorate([
    (0, typeorm_1.Entity)({ name: 'organization_settings' }),
    (0, typeorm_1.Index)('IDX_settings_orgId', ['organizationId']),
    (0, typeorm_1.Index)('IDX_settings_updatedByUser', ['updatedByUserId'])
], OrganizationSettings);
//# sourceMappingURL=organization-settings.entity.js.map