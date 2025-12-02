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
exports.CreateFinalSettlementDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const final_settlement_entity_1 = require("../entities/final-settlement.entity");
class CreateFinalSettlementDto {
    employeeId;
    lastWorkingDate;
    noticePeriodDays;
    settlementDate;
    status;
    salaryDue;
    leaveEncashment;
    gratuity;
    bonus;
    otherEarnings;
    statutoryDeductions;
    otherDeductions;
    totalEarnings;
    totalDeductions;
    netPayable;
    referenceCode;
    bankAccountId;
    remarks;
    isActive;
    static _OPENAPI_METADATA_FACTORY() {
        return { employeeId: { required: true, type: () => String }, lastWorkingDate: { required: true, type: () => String }, noticePeriodDays: { required: false, type: () => Number, minimum: 0 }, settlementDate: { required: false, type: () => String }, status: { required: false, enum: require("../entities/final-settlement.entity").FinalSettlementStatus }, salaryDue: { required: false, type: () => Number, minimum: 0 }, leaveEncashment: { required: false, type: () => Number, minimum: 0 }, gratuity: { required: false, type: () => Number, minimum: 0 }, bonus: { required: false, type: () => Number, minimum: 0 }, otherEarnings: { required: false, type: () => Number, minimum: 0 }, statutoryDeductions: { required: false, type: () => Number, minimum: 0 }, otherDeductions: { required: false, type: () => Number, minimum: 0 }, totalEarnings: { required: false, type: () => Number, minimum: 0 }, totalDeductions: { required: false, type: () => Number, minimum: 0 }, netPayable: { required: false, type: () => Number }, referenceCode: { required: false, type: () => String, maxLength: 40, pattern: "/^[A-Za-z0-9_-]{2,40}$/" }, bankAccountId: { required: false, type: () => String }, remarks: { required: false, type: () => String, maxLength: 2000 }, isActive: { required: false, type: () => Boolean } };
    }
}
exports.CreateFinalSettlementDto = CreateFinalSettlementDto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateFinalSettlementDto.prototype, "employeeId", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CreateFinalSettlementDto.prototype, "lastWorkingDate", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateFinalSettlementDto.prototype, "noticePeriodDays", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateFinalSettlementDto.prototype, "settlementDate", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(final_settlement_entity_1.FinalSettlementStatus),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateFinalSettlementDto.prototype, "status", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateFinalSettlementDto.prototype, "salaryDue", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateFinalSettlementDto.prototype, "leaveEncashment", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateFinalSettlementDto.prototype, "gratuity", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateFinalSettlementDto.prototype, "bonus", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateFinalSettlementDto.prototype, "otherEarnings", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateFinalSettlementDto.prototype, "statutoryDeductions", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateFinalSettlementDto.prototype, "otherDeductions", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateFinalSettlementDto.prototype, "totalEarnings", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateFinalSettlementDto.prototype, "totalDeductions", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateFinalSettlementDto.prototype, "netPayable", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(40),
    (0, class_validator_1.Matches)(/^[A-Za-z0-9_-]{2,40}$/),
    __metadata("design:type", String)
], CreateFinalSettlementDto.prototype, "referenceCode", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateFinalSettlementDto.prototype, "bankAccountId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(2000),
    __metadata("design:type", String)
], CreateFinalSettlementDto.prototype, "remarks", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateFinalSettlementDto.prototype, "isActive", void 0);
//# sourceMappingURL=create-final-settlement.dto.js.map