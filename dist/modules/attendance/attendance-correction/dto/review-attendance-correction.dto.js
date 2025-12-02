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
exports.ReviewAttendanceCorrectionDto = exports.AttendanceCorrectionDecision = void 0;
const openapi = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const attendance_correction_entity_1 = require("../entities/attendance-correction.entity");
var AttendanceCorrectionDecision;
(function (AttendanceCorrectionDecision) {
    AttendanceCorrectionDecision["APPROVE"] = "APPROVE";
    AttendanceCorrectionDecision["REJECT"] = "REJECT";
})(AttendanceCorrectionDecision || (exports.AttendanceCorrectionDecision = AttendanceCorrectionDecision = {}));
class ReviewAttendanceCorrectionDto {
    reviewerId;
    reviewerRole;
    decision;
    comment;
    static _OPENAPI_METADATA_FACTORY() {
        return { reviewerId: { required: true, type: () => String, format: "uuid" }, reviewerRole: { required: true, enum: require("../entities/attendance-correction.entity").AttendanceCorrectionStage }, decision: { required: true, enum: require("./review-attendance-correction.dto").AttendanceCorrectionDecision }, comment: { required: false, type: () => String, maxLength: 2000 } };
    }
}
exports.ReviewAttendanceCorrectionDto = ReviewAttendanceCorrectionDto;
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], ReviewAttendanceCorrectionDto.prototype, "reviewerId", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(attendance_correction_entity_1.AttendanceCorrectionStage),
    __metadata("design:type", String)
], ReviewAttendanceCorrectionDto.prototype, "reviewerRole", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(AttendanceCorrectionDecision),
    __metadata("design:type", String)
], ReviewAttendanceCorrectionDto.prototype, "decision", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(2000),
    __metadata("design:type", String)
], ReviewAttendanceCorrectionDto.prototype, "comment", void 0);
//# sourceMappingURL=review-attendance-correction.dto.js.map