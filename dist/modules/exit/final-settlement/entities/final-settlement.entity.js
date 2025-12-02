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
exports.FinalSettlement = exports.FinalSettlementStatus = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const uuid_util_1 = require("../../../../common/utils/uuid.util");
var FinalSettlementStatus;
(function (FinalSettlementStatus) {
    FinalSettlementStatus["DRAFT"] = "draft";
    FinalSettlementStatus["PROCESSING"] = "processing";
    FinalSettlementStatus["APPROVED"] = "approved";
    FinalSettlementStatus["PAID"] = "paid";
    FinalSettlementStatus["CANCELED"] = "canceled";
})(FinalSettlementStatus || (exports.FinalSettlementStatus = FinalSettlementStatus = {}));
let FinalSettlement = class FinalSettlement {
    id;
    assignUuid() {
        this.id = (0, uuid_util_1.generateUuidV7)();
    }
    employeeId;
    lastWorkingDate;
    noticePeriodDays;
    settlementDate;
    status;
    salaryDue;
    leaveEncashment;
    gratuity;
    bonus;
    otherEarnings;
    totalEarnings;
    statutoryDeductions;
    otherDeductions;
    totalDeductions;
    netPayable;
    referenceCode;
    bankAccountId;
    remarks;
    isActive;
    createdAt;
    updatedAt;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, employeeId: { required: true, type: () => String }, lastWorkingDate: { required: true, type: () => String }, noticePeriodDays: { required: false, type: () => Number, nullable: true }, settlementDate: { required: false, type: () => String, nullable: true }, status: { required: true, enum: require("./final-settlement.entity").FinalSettlementStatus }, salaryDue: { required: true, type: () => String }, leaveEncashment: { required: true, type: () => String }, gratuity: { required: true, type: () => String }, bonus: { required: true, type: () => String }, otherEarnings: { required: true, type: () => String }, totalEarnings: { required: true, type: () => String }, statutoryDeductions: { required: true, type: () => String }, otherDeductions: { required: true, type: () => String }, totalDeductions: { required: true, type: () => String }, netPayable: { required: true, type: () => String }, referenceCode: { required: false, type: () => String, nullable: true }, bankAccountId: { required: false, type: () => String, nullable: true }, remarks: { required: false, type: () => String, nullable: true }, isActive: { required: true, type: () => Boolean }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date } };
    }
};
exports.FinalSettlement = FinalSettlement;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], FinalSettlement.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], FinalSettlement.prototype, "assignUuid", null);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], FinalSettlement.prototype, "employeeId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date' }),
    __metadata("design:type", String)
], FinalSettlement.prototype, "lastWorkingDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', nullable: true }),
    __metadata("design:type", Object)
], FinalSettlement.prototype, "noticePeriodDays", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], FinalSettlement.prototype, "settlementDate", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: FinalSettlementStatus,
        default: FinalSettlementStatus.DRAFT,
    }),
    __metadata("design:type", String)
], FinalSettlement.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 14, scale: 2, default: 0 }),
    __metadata("design:type", String)
], FinalSettlement.prototype, "salaryDue", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 14, scale: 2, default: 0 }),
    __metadata("design:type", String)
], FinalSettlement.prototype, "leaveEncashment", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 14, scale: 2, default: 0 }),
    __metadata("design:type", String)
], FinalSettlement.prototype, "gratuity", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 14, scale: 2, default: 0 }),
    __metadata("design:type", String)
], FinalSettlement.prototype, "bonus", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 14, scale: 2, default: 0 }),
    __metadata("design:type", String)
], FinalSettlement.prototype, "otherEarnings", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 14, scale: 2, default: 0 }),
    __metadata("design:type", String)
], FinalSettlement.prototype, "totalEarnings", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 14, scale: 2, default: 0 }),
    __metadata("design:type", String)
], FinalSettlement.prototype, "statutoryDeductions", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 14, scale: 2, default: 0 }),
    __metadata("design:type", String)
], FinalSettlement.prototype, "otherDeductions", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 14, scale: 2, default: 0 }),
    __metadata("design:type", String)
], FinalSettlement.prototype, "totalDeductions", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 14, scale: 2, default: 0 }),
    __metadata("design:type", String)
], FinalSettlement.prototype, "netPayable", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 40, nullable: true, unique: true }),
    __metadata("design:type", Object)
], FinalSettlement.prototype, "referenceCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], FinalSettlement.prototype, "bankAccountId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], FinalSettlement.prototype, "remarks", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], FinalSettlement.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], FinalSettlement.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], FinalSettlement.prototype, "updatedAt", void 0);
exports.FinalSettlement = FinalSettlement = __decorate([
    (0, typeorm_1.Entity)({ name: 'final_settlements' }),
    (0, typeorm_1.Unique)('UQ_final_settlement_ref', ['referenceCode']),
    (0, typeorm_1.Index)('IDX_fs_employee', ['employeeId']),
    (0, typeorm_1.Index)('IDX_fs_status', ['status']),
    (0, typeorm_1.Index)('IDX_fs_settlementDate', ['settlementDate'])
], FinalSettlement);
//# sourceMappingURL=final-settlement.entity.js.map