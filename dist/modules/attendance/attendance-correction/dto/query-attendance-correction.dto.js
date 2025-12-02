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
exports.QueryAttendanceCorrectionDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const attendance_correction_entity_1 = require("../entities/attendance-correction.entity");
class QueryAttendanceCorrectionDto {
    employeeId;
    status;
    stage;
    assigneeId;
    hrId;
    managerId;
    dateFrom;
    dateTo;
    search;
    departmentId;
    isManagerApproval;
    page;
    limit;
    static _OPENAPI_METADATA_FACTORY() {
        return { employeeId: { required: false, type: () => String, format: "uuid" }, status: { required: false, enum: require("../entities/attendance-correction.entity").AttendanceCorrectionStatus }, stage: { required: false, enum: require("../entities/attendance-correction.entity").AttendanceCorrectionStage }, assigneeId: { required: false, type: () => String, format: "uuid" }, hrId: { required: false, type: () => String, format: "uuid" }, managerId: { required: false, type: () => String, format: "uuid" }, dateFrom: { required: false, type: () => String }, dateTo: { required: false, type: () => String }, search: { required: false, type: () => String, maxLength: 160 }, departmentId: { required: false, type: () => String, format: "uuid" }, isManagerApproval: { required: false, type: () => Boolean }, page: { required: false, type: () => Number, minimum: 1 }, limit: { required: false, type: () => Number, minimum: 1 } };
    }
}
exports.QueryAttendanceCorrectionDto = QueryAttendanceCorrectionDto;
__decorate([
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAttendanceCorrectionDto.prototype, "employeeId", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(attendance_correction_entity_1.AttendanceCorrectionStatus),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAttendanceCorrectionDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(attendance_correction_entity_1.AttendanceCorrectionStage),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAttendanceCorrectionDto.prototype, "stage", void 0);
__decorate([
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAttendanceCorrectionDto.prototype, "assigneeId", void 0);
__decorate([
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAttendanceCorrectionDto.prototype, "hrId", void 0);
__decorate([
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAttendanceCorrectionDto.prototype, "managerId", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAttendanceCorrectionDto.prototype, "dateFrom", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAttendanceCorrectionDto.prototype, "dateTo", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(160),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAttendanceCorrectionDto.prototype, "search", void 0);
__decorate([
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAttendanceCorrectionDto.prototype, "departmentId", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => typeof value === 'string' ? value.trim().toLowerCase() === 'true' : value),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], QueryAttendanceCorrectionDto.prototype, "isManagerApproval", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryAttendanceCorrectionDto.prototype, "page", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryAttendanceCorrectionDto.prototype, "limit", void 0);
//# sourceMappingURL=query-attendance-correction.dto.js.map