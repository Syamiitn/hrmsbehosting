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
exports.EmployeeSalaryDetails = exports.PayFrequency = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const employee_entity_1 = require("../../employee/entities/employee.entity");
const uuid_util_1 = require("../../../../common/utils/uuid.util");
var PayFrequency;
(function (PayFrequency) {
    PayFrequency["MONTHLY"] = "monthly";
    PayFrequency["BIWEEKLY"] = "biweekly";
    PayFrequency["WEEKLY"] = "weekly";
    PayFrequency["ANNUAL"] = "annual";
})(PayFrequency || (exports.PayFrequency = PayFrequency = {}));
let EmployeeSalaryDetails = class EmployeeSalaryDetails {
    id;
    assignUuid() {
        this.id = (0, uuid_util_1.generateUuidV7)();
    }
    payFrequency;
    currency;
    basicPay;
    hra;
    allowances;
    deductions;
    variablePayPercent;
    grossMonthly;
    netMonthly;
    annualCtc;
    hourlyRate;
    standardHoursPerWeek;
    overtimeRatePercent;
    bonusAnnual;
    otherEarnings;
    otherDeductions;
    taxWithholdingPercent;
    paymentMethod;
    bankAccountId;
    effectiveFrom;
    effectiveTo;
    isActive;
    createdAt;
    updatedAt;
    employee;
    employeeId;
    monthlyStipend;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, payFrequency: { required: true, enum: require("./employee-salary-details.entity").PayFrequency }, currency: { required: true, type: () => String }, basicPay: { required: true, type: () => String }, hra: { required: true, type: () => String }, allowances: { required: true, type: () => String }, deductions: { required: true, type: () => String }, variablePayPercent: { required: true, type: () => String }, grossMonthly: { required: true, type: () => String }, netMonthly: { required: true, type: () => String }, annualCtc: { required: true, type: () => String }, hourlyRate: { required: true, type: () => String }, standardHoursPerWeek: { required: true, type: () => String }, overtimeRatePercent: { required: true, type: () => String }, bonusAnnual: { required: true, type: () => String }, otherEarnings: { required: true, type: () => String }, otherDeductions: { required: true, type: () => String }, taxWithholdingPercent: { required: true, type: () => String }, paymentMethod: { required: false, type: () => Object }, bankAccountId: { required: false, type: () => String, nullable: true }, effectiveFrom: { required: false, type: () => String, nullable: true }, effectiveTo: { required: false, type: () => String, nullable: true }, isActive: { required: true, type: () => Boolean }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date }, employee: { required: true, type: () => require("../../employee/entities/employee.entity").Employee }, employeeId: { required: true, type: () => String }, monthlyStipend: { required: false, type: () => Number } };
    }
};
exports.EmployeeSalaryDetails = EmployeeSalaryDetails;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], EmployeeSalaryDetails.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], EmployeeSalaryDetails.prototype, "assignUuid", null);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: PayFrequency, default: PayFrequency.MONTHLY }),
    __metadata("design:type", String)
], EmployeeSalaryDetails.prototype, "payFrequency", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 3, default: 'INR' }),
    __metadata("design:type", String)
], EmployeeSalaryDetails.prototype, "currency", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 12, scale: 2, default: '0.00' }),
    __metadata("design:type", String)
], EmployeeSalaryDetails.prototype, "basicPay", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 12, scale: 2, default: '0.00' }),
    __metadata("design:type", String)
], EmployeeSalaryDetails.prototype, "hra", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 12, scale: 2, default: '0.00' }),
    __metadata("design:type", String)
], EmployeeSalaryDetails.prototype, "allowances", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 12, scale: 2, default: '0.00' }),
    __metadata("design:type", String)
], EmployeeSalaryDetails.prototype, "deductions", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 5, scale: 2, default: '0.00' }),
    __metadata("design:type", String)
], EmployeeSalaryDetails.prototype, "variablePayPercent", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 12, scale: 2, default: '0.00' }),
    __metadata("design:type", String)
], EmployeeSalaryDetails.prototype, "grossMonthly", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 12, scale: 2, default: '0.00' }),
    __metadata("design:type", String)
], EmployeeSalaryDetails.prototype, "netMonthly", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 14, scale: 2, default: '0.00' }),
    __metadata("design:type", String)
], EmployeeSalaryDetails.prototype, "annualCtc", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 12, scale: 2, default: '0.00' }),
    __metadata("design:type", String)
], EmployeeSalaryDetails.prototype, "hourlyRate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 6, scale: 2, default: '0.00' }),
    __metadata("design:type", String)
], EmployeeSalaryDetails.prototype, "standardHoursPerWeek", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 5, scale: 2, default: '0.00' }),
    __metadata("design:type", String)
], EmployeeSalaryDetails.prototype, "overtimeRatePercent", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 12, scale: 2, default: '0.00' }),
    __metadata("design:type", String)
], EmployeeSalaryDetails.prototype, "bonusAnnual", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 12, scale: 2, default: '0.00' }),
    __metadata("design:type", String)
], EmployeeSalaryDetails.prototype, "otherEarnings", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 12, scale: 2, default: '0.00' }),
    __metadata("design:type", String)
], EmployeeSalaryDetails.prototype, "otherDeductions", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 5, scale: 2, default: '0.00' }),
    __metadata("design:type", String)
], EmployeeSalaryDetails.prototype, "taxWithholdingPercent", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: ['bank_transfer', 'cash', 'cheque', 'other'],
        nullable: true,
    }),
    __metadata("design:type", Object)
], EmployeeSalaryDetails.prototype, "paymentMethod", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], EmployeeSalaryDetails.prototype, "bankAccountId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], EmployeeSalaryDetails.prototype, "effectiveFrom", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], EmployeeSalaryDetails.prototype, "effectiveTo", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], EmployeeSalaryDetails.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], EmployeeSalaryDetails.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], EmployeeSalaryDetails.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => employee_entity_1.Employee, employee => employee.salaryDetails),
    (0, typeorm_1.JoinColumn)({ name: 'employeeId' }),
    __metadata("design:type", employee_entity_1.Employee)
], EmployeeSalaryDetails.prototype, "employee", void 0);
__decorate([
    (0, typeorm_1.RelationId)((salary) => salary.employee),
    __metadata("design:type", String)
], EmployeeSalaryDetails.prototype, "employeeId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], EmployeeSalaryDetails.prototype, "monthlyStipend", void 0);
exports.EmployeeSalaryDetails = EmployeeSalaryDetails = __decorate([
    (0, typeorm_1.Entity)({ name: 'employee_salary_details' }),
    (0, typeorm_1.Index)('IDX_emp_salary_currency', ['currency'])
], EmployeeSalaryDetails);
//# sourceMappingURL=employee-salary-details.entity.js.map