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
exports.CreateEmployeeAddressDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const employee_address_entity_1 = require("../entities/employee-address.entity");
class CreateEmployeeAddressDto {
    employeeId;
    type;
    line1;
    line2;
    city;
    state;
    postalCode;
    country;
    latitude;
    longitude;
    fromDate;
    toDate;
    isPrimary;
    isActive;
    notes;
    static _OPENAPI_METADATA_FACTORY() {
        return { employeeId: { required: true, type: () => String }, type: { required: false, enum: require("../entities/employee-address.entity").AddressType }, line1: { required: true, type: () => String, maxLength: 255 }, line2: { required: false, type: () => String, maxLength: 255 }, city: { required: true, type: () => String, maxLength: 120 }, state: { required: false, type: () => String, maxLength: 120 }, postalCode: { required: false, type: () => String, maxLength: 20, pattern: "/^[A-Za-z0-9 \\-]{0,20}$/" }, country: { required: false, type: () => String, maxLength: 3, pattern: "/^[A-Za-z]{2,3}$/" }, latitude: { required: false, type: () => Number, minimum: -90, maximum: 90 }, longitude: { required: false, type: () => Number, minimum: -180, maximum: 180 }, fromDate: { required: false, type: () => String }, toDate: { required: false, type: () => String }, isPrimary: { required: false, type: () => Boolean }, isActive: { required: false, type: () => Boolean }, notes: { required: false, type: () => String, maxLength: 1000 } };
    }
}
exports.CreateEmployeeAddressDto = CreateEmployeeAddressDto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateEmployeeAddressDto.prototype, "employeeId", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(employee_address_entity_1.AddressType),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEmployeeAddressDto.prototype, "type", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], CreateEmployeeAddressDto.prototype, "line1", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], CreateEmployeeAddressDto.prototype, "line2", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(120),
    __metadata("design:type", String)
], CreateEmployeeAddressDto.prototype, "city", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(120),
    __metadata("design:type", String)
], CreateEmployeeAddressDto.prototype, "state", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(20),
    (0, class_validator_1.Matches)(/^[A-Za-z0-9 \-]{0,20}$/),
    __metadata("design:type", String)
], CreateEmployeeAddressDto.prototype, "postalCode", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(3),
    (0, class_validator_1.Matches)(/^[A-Za-z]{2,3}$/),
    __metadata("design:type", String)
], CreateEmployeeAddressDto.prototype, "country", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 7 }),
    (0, class_validator_1.Min)(-90),
    (0, class_validator_1.Max)(90),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateEmployeeAddressDto.prototype, "latitude", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 7 }),
    (0, class_validator_1.Min)(-180),
    (0, class_validator_1.Max)(180),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateEmployeeAddressDto.prototype, "longitude", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEmployeeAddressDto.prototype, "fromDate", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEmployeeAddressDto.prototype, "toDate", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateEmployeeAddressDto.prototype, "isPrimary", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateEmployeeAddressDto.prototype, "isActive", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", String)
], CreateEmployeeAddressDto.prototype, "notes", void 0);
//# sourceMappingURL=create-employee-address.dto.js.map