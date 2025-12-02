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
exports.CreatePayrollRunItemBreakupDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const payroll_run_item_breakup_entity_1 = require("../entities/payroll-run-item-breakup.entity");
class CreatePayrollRunItemBreakupDto {
    payrollRunItemId;
    type;
    componentName;
    amount;
    isTaxable;
    isActive;
    notes;
    static _OPENAPI_METADATA_FACTORY() {
        return { payrollRunItemId: { required: true, type: () => String }, type: { required: true, enum: require("../entities/payroll-run-item-breakup.entity").BreakupType }, componentName: { required: true, type: () => String, maxLength: 120 }, amount: { required: true, type: () => Number, minimum: 0 }, isTaxable: { required: false, type: () => Boolean }, isActive: { required: false, type: () => Boolean }, notes: { required: false, type: () => String, maxLength: 1000 } };
    }
}
exports.CreatePayrollRunItemBreakupDto = CreatePayrollRunItemBreakupDto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreatePayrollRunItemBreakupDto.prototype, "payrollRunItemId", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(payroll_run_item_breakup_entity_1.BreakupType),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreatePayrollRunItemBreakupDto.prototype, "type", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(120),
    __metadata("design:type", String)
], CreatePayrollRunItemBreakupDto.prototype, "componentName", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreatePayrollRunItemBreakupDto.prototype, "amount", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreatePayrollRunItemBreakupDto.prototype, "isTaxable", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreatePayrollRunItemBreakupDto.prototype, "isActive", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", String)
], CreatePayrollRunItemBreakupDto.prototype, "notes", void 0);
//# sourceMappingURL=create-payroll-run-item-breakup.dto.js.map