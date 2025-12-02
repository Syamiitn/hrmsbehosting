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
exports.QueryEmployeeSalaryDetailsDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const employee_salary_details_entity_1 = require("../entities/employee-salary-details.entity");
class QueryEmployeeSalaryDetailsDto {
    page;
    limit;
    employeeId;
    payFrequency;
    currency;
    sortBy;
    sortOrder;
    static _OPENAPI_METADATA_FACTORY() {
        return { page: { required: false, type: () => Number, minimum: 1 }, limit: { required: false, type: () => Number, minimum: 1 }, employeeId: { required: false, type: () => String }, payFrequency: { required: false, enum: require("../entities/employee-salary-details.entity").PayFrequency }, currency: { required: false, type: () => String, maxLength: 3, pattern: "/^[A-Za-z]{3}$/" }, sortBy: { required: false, type: () => String, enum: ['createdAt'] }, sortOrder: { required: false, type: () => Object, enum: ['ASC', 'DESC'] } };
    }
}
exports.QueryEmployeeSalaryDetailsDto = QueryEmployeeSalaryDetailsDto;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryEmployeeSalaryDetailsDto.prototype, "page", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryEmployeeSalaryDetailsDto.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryEmployeeSalaryDetailsDto.prototype, "employeeId", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(employee_salary_details_entity_1.PayFrequency),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryEmployeeSalaryDetailsDto.prototype, "payFrequency", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(3),
    (0, class_validator_1.Matches)(/^[A-Za-z]{3}$/),
    __metadata("design:type", String)
], QueryEmployeeSalaryDetailsDto.prototype, "currency", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['createdAt']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryEmployeeSalaryDetailsDto.prototype, "sortBy", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['ASC', 'DESC']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryEmployeeSalaryDetailsDto.prototype, "sortOrder", void 0);
//# sourceMappingURL=query-employee-salary-details.dto.js.map