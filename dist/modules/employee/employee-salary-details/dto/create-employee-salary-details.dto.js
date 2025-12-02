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
exports.CreateEmployeeSalaryDetailsDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const employee_salary_details_entity_1 = require("../entities/employee-salary-details.entity");
class CreateEmployeeSalaryDetailsDto {
    employeeId;
    payFrequency;
    currency;
    basicPay;
    hra;
    allowances;
    deductions;
    variablePayPercent;
    effectiveFrom;
    effectiveTo;
    isActive;
    hourlyRate;
    standardHoursPerWeek;
    overtimeRatePercent;
    bonusAnnual;
    otherEarnings;
    otherDeductions;
    taxWithholdingPercent;
    paymentMethod;
    bankAccountId;
    monthlyStipend;
    static _OPENAPI_METADATA_FACTORY() {
        return { employeeId: { required: true, type: () => String }, payFrequency: { required: false, enum: require("../entities/employee-salary-details.entity").PayFrequency }, currency: { required: false, type: () => String, maxLength: 3, pattern: "/^[A-Za-z]{3}$/" }, basicPay: { required: true, type: () => Number, minimum: 0 }, hra: { required: false, type: () => Number, minimum: 0 }, allowances: { required: false, type: () => Number, minimum: 0 }, deductions: { required: false, type: () => Number, minimum: 0 }, variablePayPercent: { required: false, type: () => Number, minimum: 0, maximum: 100 }, effectiveFrom: { required: false, type: () => String }, effectiveTo: { required: false, type: () => String }, isActive: { required: false, type: () => Boolean }, hourlyRate: { required: false, type: () => Number, minimum: 0 }, standardHoursPerWeek: { required: false, type: () => Number, minimum: 0 }, overtimeRatePercent: { required: false, type: () => Number, minimum: 0, maximum: 100 }, bonusAnnual: { required: false, type: () => Number, minimum: 0 }, otherEarnings: { required: false, type: () => Number, minimum: 0 }, otherDeductions: { required: false, type: () => Number, minimum: 0 }, taxWithholdingPercent: { required: false, type: () => Number, minimum: 0, maximum: 100 }, paymentMethod: { required: false, type: () => Object }, bankAccountId: { required: false, type: () => String }, monthlyStipend: { required: false, type: () => Number, minimum: 0 } };
    }
}
exports.CreateEmployeeSalaryDetailsDto = CreateEmployeeSalaryDetailsDto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateEmployeeSalaryDetailsDto.prototype, "employeeId", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(employee_salary_details_entity_1.PayFrequency),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEmployeeSalaryDetailsDto.prototype, "payFrequency", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(3),
    (0, class_validator_1.Matches)(/^[A-Za-z]{3}$/),
    __metadata("design:type", String)
], CreateEmployeeSalaryDetailsDto.prototype, "currency", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateEmployeeSalaryDetailsDto.prototype, "basicPay", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateEmployeeSalaryDetailsDto.prototype, "hra", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateEmployeeSalaryDetailsDto.prototype, "allowances", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateEmployeeSalaryDetailsDto.prototype, "deductions", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(100),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateEmployeeSalaryDetailsDto.prototype, "variablePayPercent", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEmployeeSalaryDetailsDto.prototype, "effectiveFrom", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEmployeeSalaryDetailsDto.prototype, "effectiveTo", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateEmployeeSalaryDetailsDto.prototype, "isActive", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateEmployeeSalaryDetailsDto.prototype, "hourlyRate", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateEmployeeSalaryDetailsDto.prototype, "standardHoursPerWeek", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(100),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateEmployeeSalaryDetailsDto.prototype, "overtimeRatePercent", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateEmployeeSalaryDetailsDto.prototype, "bonusAnnual", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateEmployeeSalaryDetailsDto.prototype, "otherEarnings", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateEmployeeSalaryDetailsDto.prototype, "otherDeductions", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(100),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateEmployeeSalaryDetailsDto.prototype, "taxWithholdingPercent", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(['bank_transfer', 'cash', 'cheque', 'other']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEmployeeSalaryDetailsDto.prototype, "paymentMethod", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEmployeeSalaryDetailsDto.prototype, "bankAccountId", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateEmployeeSalaryDetailsDto.prototype, "monthlyStipend", void 0);
//# sourceMappingURL=create-employee-salary-details.dto.js.map