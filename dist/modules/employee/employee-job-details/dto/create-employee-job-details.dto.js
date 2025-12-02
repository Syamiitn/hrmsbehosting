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
exports.CreateEmployeeJobDetailsDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const employee_job_details_entity_1 = require("../entities/employee-job-details.entity");
class CreateEmployeeJobDetailsDto {
    employeeId;
    jobTitle;
    jobLevel;
    jobGrade;
    band;
    costCenter;
    jobType;
    legalEntityId;
    legalEntity;
    workMode;
    workEmail;
    workPhone;
    workTimings;
    reasonForJobChange;
    otherJobDetails;
    shiftId;
    shift;
    departmentId;
    department;
    managerId;
    manager;
    hrId;
    hr;
    workLocation;
    effectiveFrom;
    effectiveTo;
    probationEndDate;
    confirmationDate;
    isActive;
    roleId;
    role;
    static _OPENAPI_METADATA_FACTORY() {
        return { employeeId: { required: true, type: () => String }, jobTitle: { required: false, type: () => String, maxLength: 160 }, jobLevel: { required: false, type: () => String, maxLength: 80 }, jobGrade: { required: false, type: () => String, maxLength: 40 }, band: { required: false, type: () => String, maxLength: 80 }, costCenter: { required: false, type: () => String, maxLength: 80 }, jobType: { required: false, type: () => String, maxLength: 80 }, legalEntityId: { required: false, type: () => String }, legalEntity: { required: false, type: () => String }, workMode: { required: false, type: () => Object }, workEmail: { required: false, type: () => String }, workPhone: { required: false, type: () => String, pattern: "/^\\+[1-9]\\d{7,14}$/" }, workTimings: { required: false, type: () => Object }, reasonForJobChange: { required: false, type: () => String }, otherJobDetails: { required: false, type: () => Object }, shiftId: { required: false, type: () => String }, shift: { required: false, type: () => String }, departmentId: { required: false, type: () => String }, department: { required: false, type: () => String }, managerId: { required: false, type: () => String }, manager: { required: false, type: () => String }, hrId: { required: false, type: () => String }, hr: { required: false, type: () => String }, workLocation: { required: false, type: () => String, maxLength: 160 }, effectiveFrom: { required: false, type: () => String }, effectiveTo: { required: false, type: () => String }, probationEndDate: { required: false, type: () => String }, confirmationDate: { required: false, type: () => String }, isActive: { required: false, type: () => Boolean }, roleId: { required: false, type: () => String }, role: { required: true, enum: require("../entities/employee-job-details.entity").UserRole } };
    }
}
exports.CreateEmployeeJobDetailsDto = CreateEmployeeJobDetailsDto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateEmployeeJobDetailsDto.prototype, "employeeId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(160),
    __metadata("design:type", String)
], CreateEmployeeJobDetailsDto.prototype, "jobTitle", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(80),
    __metadata("design:type", String)
], CreateEmployeeJobDetailsDto.prototype, "jobLevel", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(40),
    __metadata("design:type", String)
], CreateEmployeeJobDetailsDto.prototype, "jobGrade", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(80),
    __metadata("design:type", String)
], CreateEmployeeJobDetailsDto.prototype, "band", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(80),
    __metadata("design:type", String)
], CreateEmployeeJobDetailsDto.prototype, "costCenter", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(80),
    __metadata("design:type", String)
], CreateEmployeeJobDetailsDto.prototype, "jobType", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEmployeeJobDetailsDto.prototype, "legalEntityId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEmployeeJobDetailsDto.prototype, "legalEntity", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(['onsite', 'hybrid', 'remote']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEmployeeJobDetailsDto.prototype, "workMode", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateEmployeeJobDetailsDto.prototype, "workEmail", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^\+[1-9]\d{7,14}$/, {
        message: 'Phone number must be in valid international format (E.164), e.g. +14155552671 or +919876543210',
    }),
    __metadata("design:type", String)
], CreateEmployeeJobDetailsDto.prototype, "workPhone", void 0);
__decorate([
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], CreateEmployeeJobDetailsDto.prototype, "workTimings", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEmployeeJobDetailsDto.prototype, "reasonForJobChange", void 0);
__decorate([
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], CreateEmployeeJobDetailsDto.prototype, "otherJobDetails", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEmployeeJobDetailsDto.prototype, "shiftId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEmployeeJobDetailsDto.prototype, "shift", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEmployeeJobDetailsDto.prototype, "departmentId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEmployeeJobDetailsDto.prototype, "department", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEmployeeJobDetailsDto.prototype, "managerId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEmployeeJobDetailsDto.prototype, "manager", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEmployeeJobDetailsDto.prototype, "hrId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEmployeeJobDetailsDto.prototype, "hr", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(160),
    __metadata("design:type", String)
], CreateEmployeeJobDetailsDto.prototype, "workLocation", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEmployeeJobDetailsDto.prototype, "effectiveFrom", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEmployeeJobDetailsDto.prototype, "effectiveTo", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEmployeeJobDetailsDto.prototype, "probationEndDate", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEmployeeJobDetailsDto.prototype, "confirmationDate", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateEmployeeJobDetailsDto.prototype, "isActive", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEmployeeJobDetailsDto.prototype, "roleId", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(employee_job_details_entity_1.UserRole),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_transformer_1.Transform)(({ value }) => value?.toLowerCase()),
    __metadata("design:type", String)
], CreateEmployeeJobDetailsDto.prototype, "role", void 0);
//# sourceMappingURL=create-employee-job-details.dto.js.map