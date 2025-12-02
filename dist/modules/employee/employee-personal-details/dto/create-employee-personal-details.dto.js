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
exports.CreateEmployeePersonalDetailsDto = void 0;
const openapi = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const employee_personal_details_entity_1 = require("../entities/employee-personal-details.entity");
class CreateEmployeePersonalDetailsDto {
    employeeId;
    profilePicUrl;
    personalEmail;
    firstName;
    lastName;
    middleName;
    displayName;
    phoneNumber;
    dateOfBirth;
    gender;
    alternativePhone;
    maritalStatus;
    spouseName;
    fatherName;
    motherName;
    bloodGroup;
    nationality;
    religion;
    languagesKnown;
    hobbies;
    currentAddress;
    permanentAddress;
    emergencyContactName;
    emergencyContactNumber;
    disability;
    disabilityDetails;
    isActive;
    additionalInfo;
    static _OPENAPI_METADATA_FACTORY() {
        return { employeeId: { required: true, type: () => String }, profilePicUrl: { required: false, type: () => String }, personalEmail: { required: false, type: () => String, maxLength: 160, format: "email" }, firstName: { required: false, type: () => String, maxLength: 120 }, lastName: { required: false, type: () => String, maxLength: 120 }, middleName: { required: false, type: () => String, maxLength: 120 }, displayName: { required: false, type: () => String, maxLength: 240 }, phoneNumber: { required: false, type: () => String, pattern: "/^\\+[1-9]\\d{7,14}$/" }, dateOfBirth: { required: false, type: () => String }, gender: { required: false, enum: require("../entities/employee-personal-details.entity").GenderPD }, alternativePhone: { required: false, type: () => String, pattern: "/^\\+[1-9]\\d{7,14}$/" }, maritalStatus: { required: false, enum: require("../entities/employee-personal-details.entity").MaritalStatus }, spouseName: { required: false, type: () => String, maxLength: 160 }, fatherName: { required: false, type: () => String, maxLength: 160 }, motherName: { required: false, type: () => String, maxLength: 160 }, bloodGroup: { required: false, enum: require("../entities/employee-personal-details.entity").BloodGroup }, nationality: { required: false, type: () => String, maxLength: 80 }, religion: { required: false, type: () => String, maxLength: 80 }, languagesKnown: { required: false, type: () => [String], maxItems: 50 }, hobbies: { required: false, type: () => String }, currentAddress: { required: false, type: () => Object }, permanentAddress: { required: false, type: () => Object }, emergencyContactName: { required: false, type: () => String, maxLength: 160 }, emergencyContactNumber: { required: false, type: () => String, maxLength: 20, pattern: "/^[+0-9()\\-\\s]*$/" }, disability: { required: false, type: () => Boolean }, disabilityDetails: { required: false, type: () => String }, isActive: { required: false, type: () => Boolean }, additionalInfo: { required: false, type: () => Object } };
    }
}
exports.CreateEmployeePersonalDetailsDto = CreateEmployeePersonalDetailsDto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateEmployeePersonalDetailsDto.prototype, "employeeId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEmployeePersonalDetailsDto.prototype, "profilePicUrl", void 0);
__decorate([
    (0, class_validator_1.IsEmail)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(160),
    __metadata("design:type", String)
], CreateEmployeePersonalDetailsDto.prototype, "personalEmail", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(120),
    __metadata("design:type", String)
], CreateEmployeePersonalDetailsDto.prototype, "firstName", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(120),
    __metadata("design:type", String)
], CreateEmployeePersonalDetailsDto.prototype, "lastName", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(120),
    __metadata("design:type", String)
], CreateEmployeePersonalDetailsDto.prototype, "middleName", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(240),
    __metadata("design:type", String)
], CreateEmployeePersonalDetailsDto.prototype, "displayName", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^\+[1-9]\d{7,14}$/, {
        message: 'Phone number must be in valid international format (E.164), e.g. +14155552671 or +919876543210',
    }),
    __metadata("design:type", String)
], CreateEmployeePersonalDetailsDto.prototype, "phoneNumber", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEmployeePersonalDetailsDto.prototype, "dateOfBirth", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(employee_personal_details_entity_1.GenderPD),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateEmployeePersonalDetailsDto.prototype, "gender", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^\+[1-9]\d{7,14}$/, {
        message: 'Phone number must be in valid international format (E.164), e.g. +14155552671 or +919876543210',
    }),
    __metadata("design:type", String)
], CreateEmployeePersonalDetailsDto.prototype, "alternativePhone", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(employee_personal_details_entity_1.MaritalStatus),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEmployeePersonalDetailsDto.prototype, "maritalStatus", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(160),
    __metadata("design:type", String)
], CreateEmployeePersonalDetailsDto.prototype, "spouseName", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(160),
    __metadata("design:type", String)
], CreateEmployeePersonalDetailsDto.prototype, "fatherName", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(160),
    __metadata("design:type", String)
], CreateEmployeePersonalDetailsDto.prototype, "motherName", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(employee_personal_details_entity_1.BloodGroup),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEmployeePersonalDetailsDto.prototype, "bloodGroup", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(80),
    __metadata("design:type", String)
], CreateEmployeePersonalDetailsDto.prototype, "nationality", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(80),
    __metadata("design:type", String)
], CreateEmployeePersonalDetailsDto.prototype, "religion", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    (0, class_validator_1.ArrayMaxSize)(50),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], CreateEmployeePersonalDetailsDto.prototype, "languagesKnown", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEmployeePersonalDetailsDto.prototype, "hobbies", void 0);
__decorate([
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], CreateEmployeePersonalDetailsDto.prototype, "currentAddress", void 0);
__decorate([
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], CreateEmployeePersonalDetailsDto.prototype, "permanentAddress", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(160),
    __metadata("design:type", String)
], CreateEmployeePersonalDetailsDto.prototype, "emergencyContactName", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(20),
    (0, class_validator_1.Matches)(/^[+0-9()\-\s]*$/),
    __metadata("design:type", String)
], CreateEmployeePersonalDetailsDto.prototype, "emergencyContactNumber", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateEmployeePersonalDetailsDto.prototype, "disability", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEmployeePersonalDetailsDto.prototype, "disabilityDetails", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateEmployeePersonalDetailsDto.prototype, "isActive", void 0);
__decorate([
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], CreateEmployeePersonalDetailsDto.prototype, "additionalInfo", void 0);
//# sourceMappingURL=create-employee-personal-details.dto.js.map