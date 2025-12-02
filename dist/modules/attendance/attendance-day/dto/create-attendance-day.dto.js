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
exports.CreateAttendanceDayDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const attendance_day_entity_1 = require("../entities/attendance-day.entity");
class CreateAttendanceDayDto {
    employeeId;
    date;
    status;
    checkInTime;
    checkOutTime;
    workedMinutes;
    overtimeMinutes;
    lateMinutes;
    earlyLeaveMinutes;
    isApproved;
    approvedBy;
    remarks;
    hrId;
    managerId;
    correctionId;
    correctionBy;
    static _OPENAPI_METADATA_FACTORY() {
        return { employeeId: { required: true, type: () => String }, date: { required: true, type: () => String }, status: { required: false, enum: require("../entities/attendance-day.entity").AttendanceStatus }, checkInTime: { required: false, type: () => String, pattern: "/^\\d{2}:\\d{2}(:\\d{2})?$/" }, checkOutTime: { required: false, type: () => String, pattern: "/^\\d{2}:\\d{2}(:\\d{2})?$/" }, workedMinutes: { required: false, type: () => Number, minimum: 0 }, overtimeMinutes: { required: false, type: () => Number, minimum: 0 }, lateMinutes: { required: false, type: () => Number, minimum: 0 }, earlyLeaveMinutes: { required: false, type: () => Number, minimum: 0 }, isApproved: { required: false, type: () => Boolean }, approvedBy: { required: false, type: () => String }, remarks: { required: false, type: () => String, maxLength: 1000 }, hrId: { required: false, type: () => String, nullable: true }, managerId: { required: false, type: () => String, nullable: true }, correctionId: { required: false, type: () => String }, correctionBy: { required: false, type: () => String, nullable: true } };
    }
}
exports.CreateAttendanceDayDto = CreateAttendanceDayDto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateAttendanceDayDto.prototype, "employeeId", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CreateAttendanceDayDto.prototype, "date", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(attendance_day_entity_1.AttendanceStatus),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateAttendanceDayDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^\d{2}:\d{2}(:\d{2})?$/),
    __metadata("design:type", String)
], CreateAttendanceDayDto.prototype, "checkInTime", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^\d{2}:\d{2}(:\d{2})?$/),
    __metadata("design:type", String)
], CreateAttendanceDayDto.prototype, "checkOutTime", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateAttendanceDayDto.prototype, "workedMinutes", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateAttendanceDayDto.prototype, "overtimeMinutes", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateAttendanceDayDto.prototype, "lateMinutes", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateAttendanceDayDto.prototype, "earlyLeaveMinutes", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateAttendanceDayDto.prototype, "isApproved", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateAttendanceDayDto.prototype, "approvedBy", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", String)
], CreateAttendanceDayDto.prototype, "remarks", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Object)
], CreateAttendanceDayDto.prototype, "hrId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Object)
], CreateAttendanceDayDto.prototype, "managerId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateAttendanceDayDto.prototype, "correctionId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], CreateAttendanceDayDto.prototype, "correctionBy", void 0);
//# sourceMappingURL=create-attendance-day.dto.js.map