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
exports.NotifyAttendanceIssueDto = exports.AttendanceNotificationChannel = exports.AttendanceNotificationType = void 0;
const openapi = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
var AttendanceNotificationType;
(function (AttendanceNotificationType) {
    AttendanceNotificationType["LATE"] = "LATE";
    AttendanceNotificationType["ABSENCE"] = "ABSENCE";
    AttendanceNotificationType["LEAVE"] = "LEAVE";
    AttendanceNotificationType["CUSTOM"] = "CUSTOM";
})(AttendanceNotificationType || (exports.AttendanceNotificationType = AttendanceNotificationType = {}));
var AttendanceNotificationChannel;
(function (AttendanceNotificationChannel) {
    AttendanceNotificationChannel["IN_APP"] = "IN_APP";
    AttendanceNotificationChannel["EMAIL"] = "EMAIL";
    AttendanceNotificationChannel["BOTH"] = "BOTH";
})(AttendanceNotificationChannel || (exports.AttendanceNotificationChannel = AttendanceNotificationChannel = {}));
class NotifyAttendanceIssueDto {
    employeeId;
    actorId;
    type;
    channel;
    message;
    static _OPENAPI_METADATA_FACTORY() {
        return { employeeId: { required: true, type: () => String, format: "uuid" }, actorId: { required: true, type: () => String, format: "uuid" }, type: { required: true, enum: require("./notify-attendance-issue.dto").AttendanceNotificationType }, channel: { required: true, enum: require("./notify-attendance-issue.dto").AttendanceNotificationChannel }, message: { required: false, type: () => String } };
    }
}
exports.NotifyAttendanceIssueDto = NotifyAttendanceIssueDto;
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], NotifyAttendanceIssueDto.prototype, "employeeId", void 0);
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], NotifyAttendanceIssueDto.prototype, "actorId", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(AttendanceNotificationType),
    __metadata("design:type", String)
], NotifyAttendanceIssueDto.prototype, "type", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(AttendanceNotificationChannel),
    __metadata("design:type", String)
], NotifyAttendanceIssueDto.prototype, "channel", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], NotifyAttendanceIssueDto.prototype, "message", void 0);
//# sourceMappingURL=notify-attendance-issue.dto.js.map