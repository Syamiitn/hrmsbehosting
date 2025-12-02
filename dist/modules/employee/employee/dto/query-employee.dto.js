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
exports.QueryEmployeeDto = exports.EmployeeStatus = exports.UserRole = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
var UserRole;
(function (UserRole) {
    UserRole["ADMIN"] = "admin";
    UserRole["MANAGER"] = "manager";
    UserRole["EMPLOYEE"] = "employee";
    UserRole["USER"] = "user";
    UserRole["HR"] = "hr";
})(UserRole || (exports.UserRole = UserRole = {}));
var EmployeeStatus;
(function (EmployeeStatus) {
    EmployeeStatus["ACTIVE"] = "active";
    EmployeeStatus["INACTIVE"] = "inactive";
    EmployeeStatus["TERMINATED"] = "terminated";
    EmployeeStatus["ON_LEAVE"] = "on_leave";
    EmployeeStatus["PROBATION"] = "probation";
    EmployeeStatus["RESIGNED"] = "resigned";
})(EmployeeStatus || (exports.EmployeeStatus = EmployeeStatus = {}));
class QueryEmployeeDto {
    page;
    limit;
    search;
    role;
    status;
    department;
    gender;
    employeeCode;
    manager;
    isActive;
    sortBy;
    sortOrder;
    fields;
    static _OPENAPI_METADATA_FACTORY() {
        return { page: { required: false, type: () => Number, minimum: 1 }, limit: { required: false, type: () => Number, minimum: 1 }, search: { required: false, type: () => String, maxLength: 160 }, role: { required: false, enum: require("./query-employee.dto").UserRole }, status: { required: false, enum: require("./query-employee.dto").EmployeeStatus }, department: { required: false, type: () => String }, gender: { required: false, type: () => String }, employeeCode: { required: false, type: () => String }, manager: { required: false, type: () => String }, isActive: { required: false, type: () => Boolean }, sortBy: { required: false, type: () => Object, enum: ['createdAt', 'firstName', 'email'] }, sortOrder: { required: false, type: () => Object, enum: ['ASC', 'DESC'] }, fields: { required: false, type: () => String } };
    }
}
exports.QueryEmployeeDto = QueryEmployeeDto;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryEmployeeDto.prototype, "page", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryEmployeeDto.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(160),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryEmployeeDto.prototype, "search", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(UserRole),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryEmployeeDto.prototype, "role", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(EmployeeStatus),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryEmployeeDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryEmployeeDto.prototype, "department", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryEmployeeDto.prototype, "gender", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryEmployeeDto.prototype, "employeeCode", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryEmployeeDto.prototype, "manager", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => typeof value === 'string' ? value.trim().toLowerCase() === 'true' : value),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], QueryEmployeeDto.prototype, "isActive", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['createdAt', 'firstName', 'email']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryEmployeeDto.prototype, "sortBy", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['ASC', 'DESC']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryEmployeeDto.prototype, "sortOrder", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], QueryEmployeeDto.prototype, "fields", void 0);
//# sourceMappingURL=query-employee.dto.js.map