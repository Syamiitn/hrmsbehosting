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
exports.EmployeeAttendanceDashboardQueryDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
class EmployeeAttendanceDashboardQueryDto {
    employeeId;
    month;
    year;
    graceMinutes = 0;
    targetHoursPerDay = 8;
    static _OPENAPI_METADATA_FACTORY() {
        return { employeeId: { required: true, type: () => String, format: "uuid" }, month: { required: true, type: () => Number, minimum: 1, maximum: 12 }, year: { required: true, type: () => Number, minimum: 2000, maximum: 2100 }, graceMinutes: { required: false, type: () => Number, default: 0, minimum: 0 }, targetHoursPerDay: { required: false, type: () => Number, default: 8, minimum: 1 } };
    }
}
exports.EmployeeAttendanceDashboardQueryDto = EmployeeAttendanceDashboardQueryDto;
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], EmployeeAttendanceDashboardQueryDto.prototype, "employeeId", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(12),
    __metadata("design:type", Number)
], EmployeeAttendanceDashboardQueryDto.prototype, "month", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(2000),
    (0, class_validator_1.Max)(2100),
    __metadata("design:type", Number)
], EmployeeAttendanceDashboardQueryDto.prototype, "year", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], EmployeeAttendanceDashboardQueryDto.prototype, "graceMinutes", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], EmployeeAttendanceDashboardQueryDto.prototype, "targetHoursPerDay", void 0);
//# sourceMappingURL=employee-dashboard-query.dto.js.map