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
exports.QueryAttendanceDayDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const attendance_day_entity_1 = require("../entities/attendance-day.entity");
class QueryAttendanceDayDto {
    page;
    limit;
    employeeId;
    status;
    dateFrom;
    dateTo;
    search;
    sortBy;
    sortOrder;
    isApproved;
    hrId;
    managerId;
    departmentId;
    month;
    year;
    static _OPENAPI_METADATA_FACTORY() {
        return { page: { required: false, type: () => Number, minimum: 1 }, limit: { required: false, type: () => Number, minimum: 1 }, employeeId: { required: false, type: () => String }, status: { required: false, enum: require("../entities/attendance-day.entity").AttendanceStatus }, dateFrom: { required: false, type: () => String }, dateTo: { required: false, type: () => String }, search: { required: false, type: () => String, maxLength: 120 }, sortBy: { required: false, type: () => Object, enum: ['createdAt', 'date', 'employeeId'] }, sortOrder: { required: false, type: () => Object, enum: ['ASC', 'DESC'] }, isApproved: { required: false, type: () => Boolean }, hrId: { required: false, type: () => String }, managerId: { required: false, type: () => String }, departmentId: { required: false, type: () => String }, month: { required: false, type: () => Number, minimum: 1, maximum: 12 }, year: { required: false, type: () => Number } };
    }
}
exports.QueryAttendanceDayDto = QueryAttendanceDayDto;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryAttendanceDayDto.prototype, "page", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryAttendanceDayDto.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAttendanceDayDto.prototype, "employeeId", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(attendance_day_entity_1.AttendanceStatus),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAttendanceDayDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAttendanceDayDto.prototype, "dateFrom", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAttendanceDayDto.prototype, "dateTo", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(120),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAttendanceDayDto.prototype, "search", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['createdAt', 'date', 'employeeId']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAttendanceDayDto.prototype, "sortBy", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['ASC', 'DESC']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAttendanceDayDto.prototype, "sortOrder", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => typeof value === 'string' ? value.trim().toLowerCase() === 'true' : value),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], QueryAttendanceDayDto.prototype, "isApproved", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAttendanceDayDto.prototype, "hrId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAttendanceDayDto.prototype, "managerId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAttendanceDayDto.prototype, "departmentId", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => value ? parseInt(value, 10) : undefined),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(12),
    __metadata("design:type", Number)
], QueryAttendanceDayDto.prototype, "month", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => value ? parseInt(value, 10) : undefined),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], QueryAttendanceDayDto.prototype, "year", void 0);
//# sourceMappingURL=query-attendance-day.dto.js.map