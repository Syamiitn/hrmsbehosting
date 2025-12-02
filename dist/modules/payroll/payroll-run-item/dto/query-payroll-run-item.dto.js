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
exports.QueryPayrollRunItemDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const payroll_run_item_entity_1 = require("../entities/payroll-run-item.entity");
class QueryPayrollRunItemDto {
    page;
    limit;
    payrollRunId;
    employeeId;
    status;
    search;
    sortBy;
    sortOrder;
    static _OPENAPI_METADATA_FACTORY() {
        return { page: { required: false, type: () => Number, minimum: 1 }, limit: { required: false, type: () => Number, minimum: 1 }, payrollRunId: { required: false, type: () => String }, employeeId: { required: false, type: () => String }, status: { required: false, enum: require("../entities/payroll-run-item.entity").PayrollRunItemStatus }, search: { required: false, type: () => String, maxLength: 1000 }, sortBy: { required: false, type: () => Object, enum: ['createdAt', 'grossPay', 'netPay'] }, sortOrder: { required: false, type: () => Object, enum: ['ASC', 'DESC'] } };
    }
}
exports.QueryPayrollRunItemDto = QueryPayrollRunItemDto;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryPayrollRunItemDto.prototype, "page", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryPayrollRunItemDto.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryPayrollRunItemDto.prototype, "payrollRunId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryPayrollRunItemDto.prototype, "employeeId", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(payroll_run_item_entity_1.PayrollRunItemStatus),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryPayrollRunItemDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(1000),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryPayrollRunItemDto.prototype, "search", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['createdAt', 'grossPay', 'netPay']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryPayrollRunItemDto.prototype, "sortBy", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['ASC', 'DESC']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryPayrollRunItemDto.prototype, "sortOrder", void 0);
//# sourceMappingURL=query-payroll-run-item.dto.js.map