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
exports.LeaveType = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const uuid_util_1 = require("../../../../common/utils/uuid.util");
let LeaveType = class LeaveType {
    id;
    assignUuid() {
        this.id = (0, uuid_util_1.generateUuidV7)();
    }
    name;
    code;
    description;
    leaveType;
    accrualType;
    accrualRate;
    maxDaysPerYear;
    totalLeaves;
    allowHalfDay;
    proRataOnJoining;
    autoRestOnYearEnd;
    enableLeaveBalanceTracking;
    carryForward;
    maxCarryForward;
    requiresApproval;
    isPaid;
    isActive;
    isGloballyEligible;
    eligibilityRule;
    createdAt;
    updatedAt;
    companies;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, name: { required: true, type: () => String }, code: { required: false, type: () => String, nullable: true }, description: { required: false, type: () => String, nullable: true }, leaveType: { required: false, type: () => String, nullable: true }, accrualType: { required: false, type: () => String, nullable: true }, accrualRate: { required: false, type: () => String, nullable: true }, maxDaysPerYear: { required: true, type: () => Number }, totalLeaves: { required: true, type: () => Number }, allowHalfDay: { required: true, type: () => Boolean }, proRataOnJoining: { required: true, type: () => Boolean }, autoRestOnYearEnd: { required: true, type: () => Boolean }, enableLeaveBalanceTracking: { required: true, type: () => Boolean }, carryForward: { required: true, type: () => Boolean }, maxCarryForward: { required: true, type: () => Number }, requiresApproval: { required: true, type: () => Boolean }, isPaid: { required: true, type: () => Boolean }, isActive: { required: true, type: () => Boolean }, isGloballyEligible: { required: true, type: () => Boolean }, eligibilityRule: { required: false, type: () => Object }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date }, companies: { required: false, type: () => [Object] } };
    }
};
exports.LeaveType = LeaveType;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], LeaveType.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], LeaveType.prototype, "assignUuid", null);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 120 }),
    __metadata("design:type", String)
], LeaveType.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 40, nullable: true }),
    __metadata("design:type", Object)
], LeaveType.prototype, "code", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], LeaveType.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', nullable: true }),
    __metadata("design:type", Object)
], LeaveType.prototype, "leaveType", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', nullable: true }),
    __metadata("design:type", Object)
], LeaveType.prototype, "accrualType", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', nullable: true }),
    __metadata("design:type", Object)
], LeaveType.prototype, "accrualRate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 5, scale: 2, default: 0 }),
    __metadata("design:type", Number)
], LeaveType.prototype, "maxDaysPerYear", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 5, scale: 2, default: 0 }),
    __metadata("design:type", Number)
], LeaveType.prototype, "totalLeaves", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], LeaveType.prototype, "allowHalfDay", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], LeaveType.prototype, "proRataOnJoining", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], LeaveType.prototype, "autoRestOnYearEnd", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], LeaveType.prototype, "enableLeaveBalanceTracking", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], LeaveType.prototype, "carryForward", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 5, scale: 2, default: 0 }),
    __metadata("design:type", Number)
], LeaveType.prototype, "maxCarryForward", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], LeaveType.prototype, "requiresApproval", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], LeaveType.prototype, "isPaid", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], LeaveType.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], LeaveType.prototype, "isGloballyEligible", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Object)
], LeaveType.prototype, "eligibilityRule", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], LeaveType.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], LeaveType.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], LeaveType.prototype, "companies", void 0);
exports.LeaveType = LeaveType = __decorate([
    (0, typeorm_1.Entity)({ name: 'leave_types' }),
    (0, typeorm_1.Unique)('UQ_leave_type_name', ['name']),
    (0, typeorm_1.Unique)('UQ_leave_type_code', ['code']),
    (0, typeorm_1.Index)('IDX_leave_type_isActive', ['isActive'])
], LeaveType);
//# sourceMappingURL=leave-type.entity.js.map