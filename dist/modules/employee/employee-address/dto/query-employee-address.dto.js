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
exports.QueryEmployeeAddressDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const employee_address_entity_1 = require("../entities/employee-address.entity");
class QueryEmployeeAddressDto {
    page;
    limit;
    employeeId;
    type;
    city;
    state;
    country;
    isPrimary;
    isActive;
    search;
    fromFrom;
    fromTo;
    toFrom;
    toTo;
    sortBy;
    sortOrder;
    static _OPENAPI_METADATA_FACTORY() {
        return { page: { required: false, type: () => Number, minimum: 1 }, limit: { required: false, type: () => Number, minimum: 1 }, employeeId: { required: false, type: () => String }, type: { required: false, enum: require("../entities/employee-address.entity").AddressType }, city: { required: false, type: () => String, maxLength: 120 }, state: { required: false, type: () => String, maxLength: 120 }, country: { required: false, type: () => String, maxLength: 3 }, isPrimary: { required: false, type: () => Boolean }, isActive: { required: false, type: () => Boolean }, search: { required: false, type: () => String, maxLength: 160 }, fromFrom: { required: false, type: () => String }, fromTo: { required: false, type: () => String }, toFrom: { required: false, type: () => String }, toTo: { required: false, type: () => String }, sortBy: { required: false, type: () => Object, enum: ['createdAt', 'city', 'fromDate'] }, sortOrder: { required: false, type: () => Object, enum: ['ASC', 'DESC'] } };
    }
}
exports.QueryEmployeeAddressDto = QueryEmployeeAddressDto;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryEmployeeAddressDto.prototype, "page", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryEmployeeAddressDto.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryEmployeeAddressDto.prototype, "employeeId", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(employee_address_entity_1.AddressType),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryEmployeeAddressDto.prototype, "type", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(120),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryEmployeeAddressDto.prototype, "city", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(120),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryEmployeeAddressDto.prototype, "state", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(3),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryEmployeeAddressDto.prototype, "country", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => typeof value === 'string' ? value.trim().toLowerCase() === 'true' : value),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], QueryEmployeeAddressDto.prototype, "isPrimary", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => typeof value === 'string' ? value.trim().toLowerCase() === 'true' : value),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], QueryEmployeeAddressDto.prototype, "isActive", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(160),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryEmployeeAddressDto.prototype, "search", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryEmployeeAddressDto.prototype, "fromFrom", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryEmployeeAddressDto.prototype, "fromTo", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryEmployeeAddressDto.prototype, "toFrom", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryEmployeeAddressDto.prototype, "toTo", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['createdAt', 'city', 'fromDate']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryEmployeeAddressDto.prototype, "sortBy", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['ASC', 'DESC']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryEmployeeAddressDto.prototype, "sortOrder", void 0);
//# sourceMappingURL=query-employee-address.dto.js.map