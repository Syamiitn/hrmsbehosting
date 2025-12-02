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
exports.CreateEmployeeStatutoryIdDto = void 0;
const openapi = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const employee_statutory_id_entity_1 = require("../entities/employee-statutory-id.entity");
class CreateEmployeeStatutoryIdDto {
    employeeId;
    type;
    idNumber;
    issuedBy;
    issueDate;
    expiryDate;
    country;
    isVerified;
    isActive;
    notes;
    static _OPENAPI_METADATA_FACTORY() {
        return { employeeId: { required: true, type: () => String }, type: { required: false, enum: require("../entities/employee-statutory-id.entity").StatutoryIdType }, idNumber: { required: true, type: () => String, maxLength: 80, pattern: "/^[A-Za-z0-9][A-Za-z0-9\\-_.\\/ ]{1,79}$/" }, issuedBy: { required: false, type: () => String, maxLength: 120 }, issueDate: { required: false, type: () => String }, expiryDate: { required: false, type: () => String }, country: { required: false, type: () => String, maxLength: 3, pattern: "/^[A-Za-z]{2,3}$/" }, isVerified: { required: false, type: () => Boolean }, isActive: { required: false, type: () => Boolean }, notes: { required: false, type: () => String, maxLength: 1000 } };
    }
}
exports.CreateEmployeeStatutoryIdDto = CreateEmployeeStatutoryIdDto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateEmployeeStatutoryIdDto.prototype, "employeeId", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(employee_statutory_id_entity_1.StatutoryIdType),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEmployeeStatutoryIdDto.prototype, "type", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(80),
    (0, class_validator_1.Matches)(/^[A-Za-z0-9][A-Za-z0-9\-_.\/ ]{1,79}$/),
    __metadata("design:type", String)
], CreateEmployeeStatutoryIdDto.prototype, "idNumber", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(120),
    __metadata("design:type", String)
], CreateEmployeeStatutoryIdDto.prototype, "issuedBy", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEmployeeStatutoryIdDto.prototype, "issueDate", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEmployeeStatutoryIdDto.prototype, "expiryDate", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(3),
    (0, class_validator_1.Matches)(/^[A-Za-z]{2,3}$/),
    __metadata("design:type", String)
], CreateEmployeeStatutoryIdDto.prototype, "country", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateEmployeeStatutoryIdDto.prototype, "isVerified", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateEmployeeStatutoryIdDto.prototype, "isActive", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", String)
], CreateEmployeeStatutoryIdDto.prototype, "notes", void 0);
//# sourceMappingURL=create-employee-statutory-id.dto.js.map