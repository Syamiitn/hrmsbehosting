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
exports.PayrollRunItem = exports.PayrollRunItemStatus = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const uuid_util_1 = require("../../../../common/utils/uuid.util");
var PayrollRunItemStatus;
(function (PayrollRunItemStatus) {
    PayrollRunItemStatus["DRAFT"] = "draft";
    PayrollRunItemStatus["PROCESSED"] = "processed";
    PayrollRunItemStatus["PAID"] = "paid";
    PayrollRunItemStatus["CANCELED"] = "canceled";
})(PayrollRunItemStatus || (exports.PayrollRunItemStatus = PayrollRunItemStatus = {}));
let PayrollRunItem = class PayrollRunItem {
    id;
    assignUuid() {
        this.id = (0, uuid_util_1.generateUuidV7)();
    }
    payrollRunId;
    employeeId;
    basicPay;
    allowances;
    deductions;
    grossPay;
    netPay;
    status;
    notes;
    isActive;
    createdAt;
    updatedAt;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, payrollRunId: { required: true, type: () => String }, employeeId: { required: true, type: () => String }, basicPay: { required: true, type: () => String }, allowances: { required: true, type: () => String }, deductions: { required: true, type: () => String }, grossPay: { required: true, type: () => String }, netPay: { required: true, type: () => String }, status: { required: true, enum: require("./payroll-run-item.entity").PayrollRunItemStatus }, notes: { required: false, type: () => String, nullable: true }, isActive: { required: true, type: () => Boolean }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date } };
    }
};
exports.PayrollRunItem = PayrollRunItem;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], PayrollRunItem.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], PayrollRunItem.prototype, "assignUuid", null);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], PayrollRunItem.prototype, "payrollRunId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], PayrollRunItem.prototype, "employeeId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 14, scale: 2, default: 0 }),
    __metadata("design:type", String)
], PayrollRunItem.prototype, "basicPay", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 14, scale: 2, default: 0 }),
    __metadata("design:type", String)
], PayrollRunItem.prototype, "allowances", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 14, scale: 2, default: 0 }),
    __metadata("design:type", String)
], PayrollRunItem.prototype, "deductions", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 14, scale: 2, default: 0 }),
    __metadata("design:type", String)
], PayrollRunItem.prototype, "grossPay", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 14, scale: 2, default: 0 }),
    __metadata("design:type", String)
], PayrollRunItem.prototype, "netPay", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: PayrollRunItemStatus,
        default: PayrollRunItemStatus.DRAFT,
    }),
    __metadata("design:type", String)
], PayrollRunItem.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], PayrollRunItem.prototype, "notes", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], PayrollRunItem.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], PayrollRunItem.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], PayrollRunItem.prototype, "updatedAt", void 0);
exports.PayrollRunItem = PayrollRunItem = __decorate([
    (0, typeorm_1.Entity)({ name: 'payroll_run_items' }),
    (0, typeorm_1.Unique)('UQ_payroll_item_run_employee', ['payrollRunId', 'employeeId']),
    (0, typeorm_1.Index)('IDX_payroll_item_run', ['payrollRunId']),
    (0, typeorm_1.Index)('IDX_payroll_item_employee', ['employeeId'])
], PayrollRunItem);
//# sourceMappingURL=payroll-run-item.entity.js.map