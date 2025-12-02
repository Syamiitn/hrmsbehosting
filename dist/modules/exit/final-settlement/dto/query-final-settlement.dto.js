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
exports.QueryFinalSettlementDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const final_settlement_entity_1 = require("../entities/final-settlement.entity");
class QueryFinalSettlementDto {
    page;
    limit;
    employeeId;
    status;
    lastWorkingFrom;
    lastWorkingTo;
    settlementFrom;
    settlementTo;
    search;
    minNet;
    maxNet;
    sortBy;
    sortOrder;
    static _OPENAPI_METADATA_FACTORY() {
        return { page: { required: false, type: () => Number, minimum: 1 }, limit: { required: false, type: () => Number, minimum: 1 }, employeeId: { required: false, type: () => String }, status: { required: false, enum: require("../entities/final-settlement.entity").FinalSettlementStatus }, lastWorkingFrom: { required: false, type: () => String }, lastWorkingTo: { required: false, type: () => String }, settlementFrom: { required: false, type: () => String }, settlementTo: { required: false, type: () => String }, search: { required: false, type: () => String, maxLength: 120 }, minNet: { required: false, type: () => Number, minimum: 0 }, maxNet: { required: false, type: () => Number, minimum: 0 }, sortBy: { required: false, type: () => Object, enum: ['createdAt', 'settlementDate', 'netPayable'] }, sortOrder: { required: false, type: () => Object, enum: ['ASC', 'DESC'] } };
    }
}
exports.QueryFinalSettlementDto = QueryFinalSettlementDto;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryFinalSettlementDto.prototype, "page", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryFinalSettlementDto.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryFinalSettlementDto.prototype, "employeeId", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(final_settlement_entity_1.FinalSettlementStatus),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryFinalSettlementDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryFinalSettlementDto.prototype, "lastWorkingFrom", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryFinalSettlementDto.prototype, "lastWorkingTo", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryFinalSettlementDto.prototype, "settlementFrom", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryFinalSettlementDto.prototype, "settlementTo", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(120),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryFinalSettlementDto.prototype, "search", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryFinalSettlementDto.prototype, "minNet", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryFinalSettlementDto.prototype, "maxNet", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['createdAt', 'settlementDate', 'netPayable']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryFinalSettlementDto.prototype, "sortBy", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['ASC', 'DESC']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryFinalSettlementDto.prototype, "sortOrder", void 0);
//# sourceMappingURL=query-final-settlement.dto.js.map