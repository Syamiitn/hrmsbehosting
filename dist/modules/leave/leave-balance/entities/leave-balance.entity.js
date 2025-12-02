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
exports.LeaveBalance = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const leave_type_entity_1 = require("../../leave-type/entities/leave-type.entity");
const employee_entity_1 = require("../../../employee/employee/entities/employee.entity");
const uuid_util_1 = require("../../../../common/utils/uuid.util");
let LeaveBalance = class LeaveBalance {
    id;
    assignUuid() {
        this.id = (0, uuid_util_1.generateUuidV7)();
    }
    employee;
    leaveType;
    totalDays;
    usedDays;
    carryForward;
    sandwichLeavePolicy;
    reason;
    reference;
    lastUpdatedByUserId;
    isCompOff;
    compOffEarnedFrom;
    updatedAt;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, employee: { required: true, type: () => require("../../../employee/employee/entities/employee.entity").Employee }, leaveType: { required: true, type: () => require("../../leave-type/entities/leave-type.entity").LeaveType }, totalDays: { required: true, type: () => Number }, usedDays: { required: true, type: () => Number }, carryForward: { required: true, type: () => Number }, sandwichLeavePolicy: { required: true, type: () => Boolean }, reason: { required: true, type: () => String }, reference: { required: true, type: () => String }, lastUpdatedByUserId: { required: true, type: () => String }, isCompOff: { required: true, type: () => Boolean }, compOffEarnedFrom: { required: true, type: () => Date, nullable: true }, updatedAt: { required: true, type: () => Date } };
    }
};
exports.LeaveBalance = LeaveBalance;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], LeaveBalance.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], LeaveBalance.prototype, "assignUuid", null);
__decorate([
    (0, typeorm_1.ManyToOne)(() => employee_entity_1.Employee, { nullable: false, eager: true }),
    __metadata("design:type", employee_entity_1.Employee)
], LeaveBalance.prototype, "employee", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => leave_type_entity_1.LeaveType, { nullable: false, eager: true }),
    __metadata("design:type", leave_type_entity_1.LeaveType)
], LeaveBalance.prototype, "leaveType", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], LeaveBalance.prototype, "totalDays", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], LeaveBalance.prototype, "usedDays", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', nullable: true }),
    __metadata("design:type", Number)
], LeaveBalance.prototype, "carryForward", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], LeaveBalance.prototype, "sandwichLeavePolicy", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], LeaveBalance.prototype, "reason", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", String)
], LeaveBalance.prototype, "reference", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", String)
], LeaveBalance.prototype, "lastUpdatedByUserId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: false, nullable: true }),
    __metadata("design:type", Boolean)
], LeaveBalance.prototype, "isCompOff", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Object)
], LeaveBalance.prototype, "compOffEarnedFrom", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], LeaveBalance.prototype, "updatedAt", void 0);
exports.LeaveBalance = LeaveBalance = __decorate([
    (0, typeorm_1.Entity)('leave_balances'),
    (0, typeorm_1.Unique)(['employee', 'leaveType'])
], LeaveBalance);
//# sourceMappingURL=leave-balance.entity.js.map