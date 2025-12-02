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
exports.CreateSalaryComponentDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const salary_component_entity_1 = require("../entities/salary-component.entity");
class CreateSalaryComponentDto {
    name;
    code;
    description;
    type;
    calculationMethod;
    amount;
    percentage;
    formula;
    taxable;
    preTax;
    dependsOnCodes;
    sequence;
    isActive;
    static _OPENAPI_METADATA_FACTORY() {
        return { name: { required: true, type: () => String, maxLength: 120 }, code: { required: false, type: () => String, maxLength: 40, pattern: "/^[A-Za-z0-9_-]{2,40}$/" }, description: { required: false, type: () => String, maxLength: 2000 }, type: { required: false, enum: require("../entities/salary-component.entity").SalaryComponentType }, calculationMethod: { required: false, enum: require("../entities/salary-component.entity").CalculationMethod }, amount: { required: false, type: () => Number, minimum: 0 }, percentage: { required: false, type: () => Number, minimum: 0, maximum: 100 }, formula: { required: false, type: () => String, maxLength: 1000 }, taxable: { required: false, type: () => Boolean }, preTax: { required: false, type: () => Boolean }, dependsOnCodes: { required: false, type: () => String, maxLength: 255, pattern: "/^[A-Za-z0-9_,\\- ]+$/" }, sequence: { required: false, type: () => Number, minimum: 0 }, isActive: { required: false, type: () => Boolean } };
    }
}
exports.CreateSalaryComponentDto = CreateSalaryComponentDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(120),
    __metadata("design:type", String)
], CreateSalaryComponentDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(40),
    (0, class_validator_1.Matches)(/^[A-Za-z0-9_-]{2,40}$/),
    __metadata("design:type", String)
], CreateSalaryComponentDto.prototype, "code", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(2000),
    __metadata("design:type", String)
], CreateSalaryComponentDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(salary_component_entity_1.SalaryComponentType),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateSalaryComponentDto.prototype, "type", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(salary_component_entity_1.CalculationMethod),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateSalaryComponentDto.prototype, "calculationMethod", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateSalaryComponentDto.prototype, "amount", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(100),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateSalaryComponentDto.prototype, "percentage", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", String)
], CreateSalaryComponentDto.prototype, "formula", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateSalaryComponentDto.prototype, "taxable", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateSalaryComponentDto.prototype, "preTax", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(255),
    (0, class_validator_1.Matches)(/^[A-Za-z0-9_,\- ]+$/),
    __metadata("design:type", String)
], CreateSalaryComponentDto.prototype, "dependsOnCodes", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateSalaryComponentDto.prototype, "sequence", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateSalaryComponentDto.prototype, "isActive", void 0);
//# sourceMappingURL=create-salary-component.dto.js.map