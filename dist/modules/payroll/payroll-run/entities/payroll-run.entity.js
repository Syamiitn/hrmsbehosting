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
exports.PayrollRun = exports.PayrollRunStatus = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const uuid_util_1 = require("../../../../common/utils/uuid.util");
var PayrollRunStatus;
(function (PayrollRunStatus) {
    PayrollRunStatus["DRAFT"] = "draft";
    PayrollRunStatus["PROCESSING"] = "processing";
    PayrollRunStatus["PROCESSED"] = "processed";
    PayrollRunStatus["PAID"] = "paid";
    PayrollRunStatus["CANCELED"] = "canceled";
})(PayrollRunStatus || (exports.PayrollRunStatus = PayrollRunStatus = {}));
let PayrollRun = class PayrollRun {
    id;
    assignUuid() {
        this.id = (0, uuid_util_1.generateUuidV7)();
    }
    code;
    periodStart;
    periodEnd;
    payDate;
    status;
    totalEmployees;
    totalGross;
    totalDeductions;
    totalNet;
    isLocked;
    isActive;
    notes;
    createdAt;
    updatedAt;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, code: { required: false, type: () => String, nullable: true }, periodStart: { required: true, type: () => String }, periodEnd: { required: true, type: () => String }, payDate: { required: false, type: () => String, nullable: true }, status: { required: true, enum: require("./payroll-run.entity").PayrollRunStatus }, totalEmployees: { required: true, type: () => Number }, totalGross: { required: true, type: () => String }, totalDeductions: { required: true, type: () => String }, totalNet: { required: true, type: () => String }, isLocked: { required: true, type: () => Boolean }, isActive: { required: true, type: () => Boolean }, notes: { required: false, type: () => String, nullable: true }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date } };
    }
};
exports.PayrollRun = PayrollRun;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], PayrollRun.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], PayrollRun.prototype, "assignUuid", null);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 40, nullable: true, unique: true }),
    __metadata("design:type", Object)
], PayrollRun.prototype, "code", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date' }),
    __metadata("design:type", String)
], PayrollRun.prototype, "periodStart", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date' }),
    __metadata("design:type", String)
], PayrollRun.prototype, "periodEnd", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], PayrollRun.prototype, "payDate", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: PayrollRunStatus,
        default: PayrollRunStatus.DRAFT,
    }),
    __metadata("design:type", String)
], PayrollRun.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', unsigned: true, default: 0 }),
    __metadata("design:type", Number)
], PayrollRun.prototype, "totalEmployees", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 14, scale: 2, default: 0 }),
    __metadata("design:type", String)
], PayrollRun.prototype, "totalGross", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 14, scale: 2, default: 0 }),
    __metadata("design:type", String)
], PayrollRun.prototype, "totalDeductions", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 14, scale: 2, default: 0 }),
    __metadata("design:type", String)
], PayrollRun.prototype, "totalNet", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], PayrollRun.prototype, "isLocked", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], PayrollRun.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], PayrollRun.prototype, "notes", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], PayrollRun.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], PayrollRun.prototype, "updatedAt", void 0);
exports.PayrollRun = PayrollRun = __decorate([
    (0, typeorm_1.Entity)({ name: 'payroll_runs' }),
    (0, typeorm_1.Unique)('UQ_payroll_period', ['periodStart', 'periodEnd']),
    (0, typeorm_1.Index)('IDX_payroll_status', ['status']),
    (0, typeorm_1.Index)('IDX_payroll_periodStart', ['periodStart']),
    (0, typeorm_1.Index)('IDX_payroll_payDate', ['payDate'])
], PayrollRun);
//# sourceMappingURL=payroll-run.entity.js.map