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
exports.QueryPayrollRunDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const payroll_run_entity_1 = require("../entities/payroll-run.entity");
class QueryPayrollRunDto {
    page;
    limit;
    status;
    code;
    search;
    periodStartFrom;
    periodStartTo;
    payDateFrom;
    payDateTo;
    sortBy;
    sortOrder;
    static _OPENAPI_METADATA_FACTORY() {
        return { page: { required: false, type: () => Number, minimum: 1 }, limit: { required: false, type: () => Number, minimum: 1 }, status: { required: false, enum: require("../entities/payroll-run.entity").PayrollRunStatus }, code: { required: false, type: () => String, maxLength: 40 }, search: { required: false, type: () => String, maxLength: 120 }, periodStartFrom: { required: false, type: () => String }, periodStartTo: { required: false, type: () => String }, payDateFrom: { required: false, type: () => String }, payDateTo: { required: false, type: () => String }, sortBy: { required: false, type: () => Object, enum: ['createdAt', 'periodStart', 'payDate'] }, sortOrder: { required: false, type: () => Object, enum: ['ASC', 'DESC'] } };
    }
}
exports.QueryPayrollRunDto = QueryPayrollRunDto;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryPayrollRunDto.prototype, "page", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryPayrollRunDto.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(payroll_run_entity_1.PayrollRunStatus),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryPayrollRunDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(40),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryPayrollRunDto.prototype, "code", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(120),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryPayrollRunDto.prototype, "search", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryPayrollRunDto.prototype, "periodStartFrom", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryPayrollRunDto.prototype, "periodStartTo", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryPayrollRunDto.prototype, "payDateFrom", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryPayrollRunDto.prototype, "payDateTo", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['createdAt', 'periodStart', 'payDate']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryPayrollRunDto.prototype, "sortBy", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['ASC', 'DESC']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryPayrollRunDto.prototype, "sortOrder", void 0);
//# sourceMappingURL=query-payroll-run.dto.js.map