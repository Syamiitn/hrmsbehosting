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
exports.CreateAttendanceTimeEntryDto = void 0;
const openapi = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const attendance_time_entry_entity_1 = require("../entities/attendance-time-entry.entity");
class CreateAttendanceTimeEntryDto {
    employeeId;
    date;
    startTime;
    endTime;
    type;
    source;
    isApproved;
    approvedBy;
    notes;
    hrId;
    managerId;
    status;
    deviceId;
    correctionId;
    correctionBy;
    static _OPENAPI_METADATA_FACTORY() {
        return { employeeId: { required: true, type: () => String }, date: { required: true, type: () => String }, startTime: { required: true, type: () => String, pattern: "/^\\d{2}:\\d{2}(:\\d{2})?$/" }, endTime: { required: true, type: () => String }, type: { required: false, enum: require("../entities/attendance-time-entry.entity").TimeEntryType }, source: { required: false, enum: require("../entities/attendance-time-entry.entity").TimeEntrySource }, isApproved: { required: false, type: () => Boolean }, approvedBy: { required: false, type: () => String }, notes: { required: false, type: () => String, maxLength: 1000 }, hrId: { required: false, type: () => String }, managerId: { required: false, type: () => String }, status: { required: true, type: () => Object, enum: ['IN', 'OUT'] }, deviceId: { required: false, type: () => String }, correctionId: { required: false, type: () => String }, correctionBy: { required: false, type: () => String } };
    }
}
exports.CreateAttendanceTimeEntryDto = CreateAttendanceTimeEntryDto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateAttendanceTimeEntryDto.prototype, "employeeId", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CreateAttendanceTimeEntryDto.prototype, "date", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.Matches)(/^\d{2}:\d{2}(:\d{2})?$/),
    __metadata("design:type", String)
], CreateAttendanceTimeEntryDto.prototype, "startTime", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateAttendanceTimeEntryDto.prototype, "endTime", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(attendance_time_entry_entity_1.TimeEntryType),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateAttendanceTimeEntryDto.prototype, "type", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(attendance_time_entry_entity_1.TimeEntrySource),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateAttendanceTimeEntryDto.prototype, "source", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateAttendanceTimeEntryDto.prototype, "isApproved", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateAttendanceTimeEntryDto.prototype, "approvedBy", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", String)
], CreateAttendanceTimeEntryDto.prototype, "notes", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateAttendanceTimeEntryDto.prototype, "hrId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateAttendanceTimeEntryDto.prototype, "managerId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['IN', 'OUT']),
    __metadata("design:type", String)
], CreateAttendanceTimeEntryDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateAttendanceTimeEntryDto.prototype, "deviceId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateAttendanceTimeEntryDto.prototype, "correctionId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateAttendanceTimeEntryDto.prototype, "correctionBy", void 0);
//# sourceMappingURL=create-attendance-time-entry.dto.js.map