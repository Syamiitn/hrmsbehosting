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
exports.CreatePayrollRunDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const payroll_run_entity_1 = require("../entities/payroll-run.entity");
class CreatePayrollRunDto {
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
    static _OPENAPI_METADATA_FACTORY() {
        return { code: { required: false, type: () => String, maxLength: 40, pattern: "/^[A-Za-z0-9_-]+$/" }, periodStart: { required: true, type: () => String }, periodEnd: { required: true, type: () => String }, payDate: { required: false, type: () => String }, status: { required: false, enum: require("../entities/payroll-run.entity").PayrollRunStatus }, totalEmployees: { required: false, type: () => Number, minimum: 0 }, totalGross: { required: false, type: () => Number, minimum: 0 }, totalDeductions: { required: false, type: () => Number, minimum: 0 }, totalNet: { required: false, type: () => Number, minimum: 0 }, isLocked: { required: false, type: () => Boolean }, isActive: { required: false, type: () => Boolean }, notes: { required: false, type: () => String } };
    }
}
exports.CreatePayrollRunDto = CreatePayrollRunDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(40),
    (0, class_validator_1.Matches)(/^[A-Za-z0-9_-]+$/),
    __metadata("design:type", String)
], CreatePayrollRunDto.prototype, "code", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreatePayrollRunDto.prototype, "periodStart", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreatePayrollRunDto.prototype, "periodEnd", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreatePayrollRunDto.prototype, "payDate", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(payroll_run_entity_1.PayrollRunStatus),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreatePayrollRunDto.prototype, "status", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreatePayrollRunDto.prototype, "totalEmployees", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreatePayrollRunDto.prototype, "totalGross", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreatePayrollRunDto.prototype, "totalDeductions", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreatePayrollRunDto.prototype, "totalNet", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreatePayrollRunDto.prototype, "isLocked", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreatePayrollRunDto.prototype, "isActive", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreatePayrollRunDto.prototype, "notes", void 0);
//# sourceMappingURL=create-payroll-run.dto.js.map