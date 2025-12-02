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
exports.Separation = exports.AssetClearanceStatus = exports.Types = exports.SeparationStatus = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const uuid_util_1 = require("../../../../common/utils/uuid.util");
const employee_entity_1 = require("../../../employee/employee/entities/employee.entity");
var SeparationStatus;
(function (SeparationStatus) {
    SeparationStatus["DRAFT"] = "draft";
    SeparationStatus["SUBMITTED"] = "submitted";
    SeparationStatus["APPROVED"] = "approved";
    SeparationStatus["REJECTED"] = "rejected";
    SeparationStatus["WITHDRAWN"] = "withdrawn";
    SeparationStatus["FINALIZED"] = "finalized";
})(SeparationStatus || (exports.SeparationStatus = SeparationStatus = {}));
var Types;
(function (Types) {
    Types["VOLUNTARY"] = "voluntary";
    Types["INVOLUNTARY"] = "involuntary";
    Types["DRAFT"] = "draft";
})(Types || (exports.Types = Types = {}));
var AssetClearanceStatus;
(function (AssetClearanceStatus) {
    AssetClearanceStatus["PENDING"] = "pending";
    AssetClearanceStatus["CLEARED"] = "cleared";
    AssetClearanceStatus["HOLD"] = "hold";
    AssetClearanceStatus["NOT_APPLICABLE"] = "not_applicable";
})(AssetClearanceStatus || (exports.AssetClearanceStatus = AssetClearanceStatus = {}));
let Separation = class Separation {
    id;
    assignUuid() {
        this.id = (0, uuid_util_1.generateUuidV7)();
    }
    employeeId;
    managerId;
    intendedDate;
    intendedLastWorkingDate;
    approvedLastWorkingDate;
    status;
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
    tenantId;
    hrId;
    createdAt;
    updatedAt;
    ManagerApproval;
    hrApproval;
    type;
    category;
    supportingDetails;
    employee;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, employeeId: { required: true, type: () => String }, managerId: { required: false, type: () => String, nullable: true }, intendedDate: { required: true, type: () => String }, intendedLastWorkingDate: { required: true, type: () => String }, approvedLastWorkingDate: { required: false, type: () => String, nullable: true }, status: { required: true, enum: require("./separation.entity").SeparationStatus }, reasonId: { required: false, type: () => String, nullable: true }, reasonNote: { required: false, type: () => String, nullable: true }, noticePeriodDays: { required: false, type: () => Number, nullable: true }, noticePeriodStartDate: { required: false, type: () => String, nullable: true }, noticePeriodEndDate: { required: false, type: () => String, nullable: true }, assetStatus: { required: true, enum: require("./separation.entity").AssetClearanceStatus }, changedBy: { required: false, type: () => String, nullable: true }, changedAt: { required: false, type: () => Date, nullable: true }, remarks: { required: false, type: () => String, nullable: true }, finalizedBy: { required: false, type: () => String, nullable: true }, finalizedAt: { required: false, type: () => Date, nullable: true }, isActive: { required: true, type: () => Boolean }, tenantId: { required: false, type: () => String, nullable: true }, hrId: { required: false, type: () => String, nullable: true }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date }, ManagerApproval: { required: true, type: () => Boolean }, hrApproval: { required: true, type: () => Boolean }, type: { required: true, enum: require("./separation.entity").Types }, category: { required: false, type: () => String, nullable: true }, supportingDetails: { required: false, type: () => String, nullable: true }, employee: { required: true, type: () => require("../../../employee/employee/entities/employee.entity").Employee } };
    }
};
exports.Separation = Separation;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Separation.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], Separation.prototype, "assignUuid", null);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], Separation.prototype, "employeeId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], Separation.prototype, "managerId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date' }),
    __metadata("design:type", String)
], Separation.prototype, "intendedDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date' }),
    __metadata("design:type", String)
], Separation.prototype, "intendedLastWorkingDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], Separation.prototype, "approvedLastWorkingDate", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: SeparationStatus,
        default: SeparationStatus.DRAFT,
    }),
    __metadata("design:type", String)
], Separation.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], Separation.prototype, "reasonId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Separation.prototype, "reasonNote", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', nullable: true }),
    __metadata("design:type", Object)
], Separation.prototype, "noticePeriodDays", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], Separation.prototype, "noticePeriodStartDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], Separation.prototype, "noticePeriodEndDate", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: AssetClearanceStatus,
        default: AssetClearanceStatus.PENDING,
    }),
    __metadata("design:type", String)
], Separation.prototype, "assetStatus", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], Separation.prototype, "changedBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Object)
], Separation.prototype, "changedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Separation.prototype, "remarks", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], Separation.prototype, "finalizedBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Object)
], Separation.prototype, "finalizedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], Separation.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], Separation.prototype, "tenantId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], Separation.prototype, "hrId", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], Separation.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], Separation.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], Separation.prototype, "ManagerApproval", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], Separation.prototype, "hrApproval", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: Types,
        default: Types.DRAFT,
    }),
    __metadata("design:type", String)
], Separation.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Separation.prototype, "category", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Separation.prototype, "supportingDetails", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => employee_entity_1.Employee, (employee) => employee.separations),
    __metadata("design:type", employee_entity_1.Employee)
], Separation.prototype, "employee", void 0);
exports.Separation = Separation = __decorate([
    (0, typeorm_1.Entity)({ name: 'separation' }),
    (0, typeorm_1.Index)('IDX_separation_employeeId', ['employeeId']),
    (0, typeorm_1.Index)('IDX_separation_managerId', ['managerId']),
    (0, typeorm_1.Index)('IDX_separation_status', ['status']),
    (0, typeorm_1.Index)('IDX_separation_reasonId', ['reasonId']),
    (0, typeorm_1.Index)('IDX_separation_noticePeriodEndDate', ['noticePeriodEndDate'])
], Separation);
//# sourceMappingURL=separation.entity.js.map