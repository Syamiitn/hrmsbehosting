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
exports.PayrollRunItemBreakup = exports.BreakupType = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const uuid_util_1 = require("../../../../common/utils/uuid.util");
var BreakupType;
(function (BreakupType) {
    BreakupType["EARNING"] = "earning";
    BreakupType["DEDUCTION"] = "deduction";
})(BreakupType || (exports.BreakupType = BreakupType = {}));
let PayrollRunItemBreakup = class PayrollRunItemBreakup {
    id;
    assignUuid() {
        this.id = (0, uuid_util_1.generateUuidV7)();
    }
    payrollRunItemId;
    type;
    componentName;
    amount;
    isTaxable;
    notes;
    isActive;
    createdAt;
    updatedAt;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, payrollRunItemId: { required: true, type: () => String }, type: { required: true, enum: require("./payroll-run-item-breakup.entity").BreakupType }, componentName: { required: true, type: () => String }, amount: { required: true, type: () => String }, isTaxable: { required: true, type: () => Boolean }, notes: { required: false, type: () => String, nullable: true }, isActive: { required: true, type: () => Boolean }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date } };
    }
};
exports.PayrollRunItemBreakup = PayrollRunItemBreakup;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], PayrollRunItemBreakup.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], PayrollRunItemBreakup.prototype, "assignUuid", null);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], PayrollRunItemBreakup.prototype, "payrollRunItemId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: BreakupType, default: BreakupType.EARNING }),
    __metadata("design:type", String)
], PayrollRunItemBreakup.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 120 }),
    __metadata("design:type", String)
], PayrollRunItemBreakup.prototype, "componentName", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 14, scale: 2, default: 0 }),
    __metadata("design:type", String)
], PayrollRunItemBreakup.prototype, "amount", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], PayrollRunItemBreakup.prototype, "isTaxable", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], PayrollRunItemBreakup.prototype, "notes", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], PayrollRunItemBreakup.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], PayrollRunItemBreakup.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], PayrollRunItemBreakup.prototype, "updatedAt", void 0);
exports.PayrollRunItemBreakup = PayrollRunItemBreakup = __decorate([
    (0, typeorm_1.Entity)({ name: 'payroll_run_item_breakups' }),
    (0, typeorm_1.Unique)('UQ_breakup_per_item', ['payrollRunItemId', 'type', 'componentName']),
    (0, typeorm_1.Index)('IDX_breakup_item', ['payrollRunItemId']),
    (0, typeorm_1.Index)('IDX_breakup_type', ['type'])
], PayrollRunItemBreakup);
//# sourceMappingURL=payroll-run-item-breakup.entity.js.map