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
exports.CreateEmployeeBankAccountDto = void 0;
const openapi = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const employee_bank_account_entity_1 = require("../entities/employee-bank-account.entity");
class CreateEmployeeBankAccountDto {
    employeeId;
    accountHolderName;
    bankName;
    branchName;
    accountNumber;
    accountType;
    swiftCode;
    ifsc;
    isPrimary;
    isActive;
    static _OPENAPI_METADATA_FACTORY() {
        return { employeeId: { required: true, type: () => String }, accountHolderName: { required: true, type: () => String, maxLength: 120 }, bankName: { required: true, type: () => String, maxLength: 120 }, branchName: { required: false, type: () => String, maxLength: 120 }, accountNumber: { required: true, type: () => String, pattern: "/^[A-Za-z0-9]{8,34}$/" }, accountType: { required: false, enum: require("../entities/employee-bank-account.entity").AccountType }, swiftCode: { required: false, type: () => String, pattern: "/^[A-Z0-9]{8}([A-Z0-9]{3})?$/i" }, ifsc: { required: false, type: () => String, pattern: "/^[A-Z]{4}0[A-Z0-9]{6}$/i" }, isPrimary: { required: false, type: () => Boolean }, isActive: { required: false, type: () => Boolean } };
    }
}
exports.CreateEmployeeBankAccountDto = CreateEmployeeBankAccountDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateEmployeeBankAccountDto.prototype, "employeeId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(120),
    __metadata("design:type", String)
], CreateEmployeeBankAccountDto.prototype, "accountHolderName", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(120),
    __metadata("design:type", String)
], CreateEmployeeBankAccountDto.prototype, "bankName", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(120),
    __metadata("design:type", String)
], CreateEmployeeBankAccountDto.prototype, "branchName", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.Matches)(/^[A-Za-z0-9]{8,34}$/),
    __metadata("design:type", String)
], CreateEmployeeBankAccountDto.prototype, "accountNumber", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(employee_bank_account_entity_1.AccountType),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEmployeeBankAccountDto.prototype, "accountType", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^[A-Z0-9]{8}([A-Z0-9]{3})?$/i),
    __metadata("design:type", String)
], CreateEmployeeBankAccountDto.prototype, "swiftCode", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^[A-Z]{4}0[A-Z0-9]{6}$/i),
    __metadata("design:type", String)
], CreateEmployeeBankAccountDto.prototype, "ifsc", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateEmployeeBankAccountDto.prototype, "isPrimary", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateEmployeeBankAccountDto.prototype, "isActive", void 0);
//# sourceMappingURL=create-employee-bank-account.dto.js.map