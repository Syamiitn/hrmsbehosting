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
exports.QuerySalaryComponentDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const salary_component_entity_1 = require("../entities/salary-component.entity");
class QuerySalaryComponentDto {
    page;
    limit;
    search;
    type;
    calculationMethod;
    taxable;
    preTax;
    minAmount;
    maxAmount;
    minPercentage;
    maxPercentage;
    minSequence;
    maxSequence;
    isActive;
    sortBy;
    sortOrder;
    static _OPENAPI_METADATA_FACTORY() {
        return { page: { required: false, type: () => Number, minimum: 1 }, limit: { required: false, type: () => Number, minimum: 1 }, search: { required: false, type: () => String, maxLength: 160 }, type: { required: false, enum: require("../entities/salary-component.entity").SalaryComponentType }, calculationMethod: { required: false, enum: require("../entities/salary-component.entity").CalculationMethod }, taxable: { required: false, type: () => Boolean }, preTax: { required: false, type: () => Boolean }, minAmount: { required: false, type: () => Number, minimum: 0 }, maxAmount: { required: false, type: () => Number, minimum: 0 }, minPercentage: { required: false, type: () => Number, minimum: 0, maximum: 100 }, maxPercentage: { required: false, type: () => Number, minimum: 0, maximum: 100 }, minSequence: { required: false, type: () => Number, minimum: 0 }, maxSequence: { required: false, type: () => Number, minimum: 0 }, isActive: { required: false, type: () => Boolean }, sortBy: { required: false, type: () => Object, enum: ['createdAt', 'name', 'sequence'] }, sortOrder: { required: false, type: () => Object, enum: ['ASC', 'DESC'] } };
    }
}
exports.QuerySalaryComponentDto = QuerySalaryComponentDto;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QuerySalaryComponentDto.prototype, "page", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QuerySalaryComponentDto.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(160),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QuerySalaryComponentDto.prototype, "search", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(salary_component_entity_1.SalaryComponentType),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QuerySalaryComponentDto.prototype, "type", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(salary_component_entity_1.CalculationMethod),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QuerySalaryComponentDto.prototype, "calculationMethod", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], QuerySalaryComponentDto.prototype, "taxable", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], QuerySalaryComponentDto.prototype, "preTax", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QuerySalaryComponentDto.prototype, "minAmount", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QuerySalaryComponentDto.prototype, "maxAmount", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(100),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QuerySalaryComponentDto.prototype, "minPercentage", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(100),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QuerySalaryComponentDto.prototype, "maxPercentage", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QuerySalaryComponentDto.prototype, "minSequence", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QuerySalaryComponentDto.prototype, "maxSequence", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], QuerySalaryComponentDto.prototype, "isActive", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['createdAt', 'name', 'sequence']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QuerySalaryComponentDto.prototype, "sortBy", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['ASC', 'DESC']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QuerySalaryComponentDto.prototype, "sortOrder", void 0);
//# sourceMappingURL=query-salary-component.dto.js.map