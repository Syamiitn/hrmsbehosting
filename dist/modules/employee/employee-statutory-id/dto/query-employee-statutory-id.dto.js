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
exports.QueryEmployeeStatutoryIdDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const employee_statutory_id_entity_1 = require("../entities/employee-statutory-id.entity");
class QueryEmployeeStatutoryIdDto {
    page;
    limit;
    employeeId;
    type;
    country;
    isVerified;
    isActive;
    search;
    issueFrom;
    issueTo;
    expiryFrom;
    expiryTo;
    sortBy;
    sortOrder;
    static _OPENAPI_METADATA_FACTORY() {
        return { page: { required: false, type: () => Number, minimum: 1 }, limit: { required: false, type: () => Number, minimum: 1 }, employeeId: { required: false, type: () => String }, type: { required: false, enum: require("../entities/employee-statutory-id.entity").StatutoryIdType }, country: { required: false, type: () => String, maxLength: 3 }, isVerified: { required: false, type: () => Boolean }, isActive: { required: false, type: () => Boolean }, search: { required: false, type: () => String, maxLength: 120 }, issueFrom: { required: false, type: () => String }, issueTo: { required: false, type: () => String }, expiryFrom: { required: false, type: () => String }, expiryTo: { required: false, type: () => String }, sortBy: { required: false, type: () => Object, enum: ['createdAt', 'expiryDate', 'idNumber'] }, sortOrder: { required: false, type: () => Object, enum: ['ASC', 'DESC'] } };
    }
}
exports.QueryEmployeeStatutoryIdDto = QueryEmployeeStatutoryIdDto;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryEmployeeStatutoryIdDto.prototype, "page", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryEmployeeStatutoryIdDto.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryEmployeeStatutoryIdDto.prototype, "employeeId", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(employee_statutory_id_entity_1.StatutoryIdType),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryEmployeeStatutoryIdDto.prototype, "type", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(3),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryEmployeeStatutoryIdDto.prototype, "country", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => typeof value === 'string' ? value.trim().toLowerCase() === 'true' : value),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], QueryEmployeeStatutoryIdDto.prototype, "isVerified", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => typeof value === 'string' ? value.trim().toLowerCase() === 'true' : value),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], QueryEmployeeStatutoryIdDto.prototype, "isActive", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(120),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryEmployeeStatutoryIdDto.prototype, "search", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryEmployeeStatutoryIdDto.prototype, "issueFrom", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryEmployeeStatutoryIdDto.prototype, "issueTo", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryEmployeeStatutoryIdDto.prototype, "expiryFrom", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryEmployeeStatutoryIdDto.prototype, "expiryTo", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['createdAt', 'expiryDate', 'idNumber']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryEmployeeStatutoryIdDto.prototype, "sortBy", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['ASC', 'DESC']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryEmployeeStatutoryIdDto.prototype, "sortOrder", void 0);
//# sourceMappingURL=query-employee-statutory-id.dto.js.map