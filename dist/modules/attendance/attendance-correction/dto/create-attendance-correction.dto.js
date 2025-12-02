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
exports.CreateAttendanceCorrectionDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const attendance_correction_entity_1 = require("../entities/attendance-correction.entity");
const TIME_REGEX = /^([0-1]\d|2[0-3]):([0-5]\d)(:[0-5]\d)?$/;
class CreateAttendanceCorrectionDto {
    employeeId;
    submittedByUserId;
    date;
    correctionType;
    status;
    requestedCheckInTime;
    requestedCheckOutTime;
    reason;
    managerApproverId;
    hrApproverId;
    correctionBy;
    isManagerApproval;
    submit;
    hrReviewedAt;
    managerReviewedAt;
    static _OPENAPI_METADATA_FACTORY() {
        return { employeeId: { required: true, type: () => String, format: "uuid" }, submittedByUserId: { required: true, type: () => String, format: "uuid" }, date: { required: true, type: () => String }, correctionType: { required: true, enum: require("../entities/attendance-correction.entity").AttendanceCorrectionType }, status: { required: true, enum: require("../entities/attendance-correction.entity").AttendanceCorrectionStatus }, requestedCheckInTime: { required: false, type: () => String, pattern: "TIME_REGEX" }, requestedCheckOutTime: { required: false, type: () => String, pattern: "TIME_REGEX" }, reason: { required: true, type: () => String, maxLength: 2000 }, managerApproverId: { required: false, type: () => String, format: "uuid" }, hrApproverId: { required: false, type: () => String, format: "uuid" }, correctionBy: { required: false, type: () => String, format: "uuid" }, isManagerApproval: { required: false, type: () => Boolean }, submit: { required: false, type: () => Boolean }, hrReviewedAt: { required: false, type: () => String, nullable: true }, managerReviewedAt: { required: false, type: () => String, nullable: true } };
    }
}
exports.CreateAttendanceCorrectionDto = CreateAttendanceCorrectionDto;
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], CreateAttendanceCorrectionDto.prototype, "employeeId", void 0);
__decorate([
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateAttendanceCorrectionDto.prototype, "submittedByUserId", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CreateAttendanceCorrectionDto.prototype, "date", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(attendance_correction_entity_1.AttendanceCorrectionType),
    __metadata("design:type", String)
], CreateAttendanceCorrectionDto.prototype, "correctionType", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(attendance_correction_entity_1.AttendanceCorrectionStatus),
    __metadata("design:type", String)
], CreateAttendanceCorrectionDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(TIME_REGEX),
    __metadata("design:type", String)
], CreateAttendanceCorrectionDto.prototype, "requestedCheckInTime", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(TIME_REGEX),
    __metadata("design:type", String)
], CreateAttendanceCorrectionDto.prototype, "requestedCheckOutTime", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(2000),
    __metadata("design:type", String)
], CreateAttendanceCorrectionDto.prototype, "reason", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], CreateAttendanceCorrectionDto.prototype, "managerApproverId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], CreateAttendanceCorrectionDto.prototype, "hrApproverId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], CreateAttendanceCorrectionDto.prototype, "correctionBy", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateAttendanceCorrectionDto.prototype, "isManagerApproval", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Boolean),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateAttendanceCorrectionDto.prototype, "submit", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", Object)
], CreateAttendanceCorrectionDto.prototype, "hrReviewedAt", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", Object)
], CreateAttendanceCorrectionDto.prototype, "managerReviewedAt", void 0);
//# sourceMappingURL=create-attendance-correction.dto.js.map